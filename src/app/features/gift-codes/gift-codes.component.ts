import { DatePipe } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { firstValueFrom, timeout } from 'rxjs';

import { ApiClient, apiErrorMessage } from '../../core/api/api-client';
import {
  GiftAttempt,
  GiftLord,
  GiftService,
  GiftStatus,
} from '../../core/api/api.models';
import { PAGE_SEO } from '../../core/seo/seo.constants';
import { SeoService } from '../../core/seo/seo.service';
import {
  GiftResult,
  describeAnswer,
  giftCodeRequest,
  readAnswer,
} from './gift-code.protocol';

// The API enforces the same list limits.
const MAX_LORDS = 50;
const MAX_CODES = 30;
const MAX_CODE_LENGTH = 40;
/** Attempts in 24 hours. The game's real limit is unknown, so this one is a careful guess. */
const DAILY_LIMIT = 100;
/** Wrong UIDs or codes in a row that end the run: more would look like guessing. */
const MAX_MISTAKES = 5;

const DAY_MS = 24 * 60 * 60 * 1000;
const TIMEOUT_MS = 30000;
const MIN_PAUSE_MS = 5000;
const MAX_PAUSE_MS = 8000;

const STATUS: Record<GiftStatus, { label: string; badge: string }> = {
  Claimed: { label: 'Redeemed', badge: 'badge--success' },
  Used: { label: 'Already used', badge: 'badge--muted' },
  BadCode: { label: 'Bad code', badge: 'badge--danger' },
  NotEligible: { label: 'Not eligible', badge: 'badge--muted' },
  BadUid: { label: 'Wrong UID', badge: 'badge--danger' },
  Unsure: { label: 'Unsure', badge: '' },
  Blocked: { label: 'Stopped', badge: 'badge--danger' },
};

/** Final for this lord and code, so there is no reason to send it again. */
const FINAL: readonly GiftStatus[] = ['Claimed', 'Used', 'NotEligible'];

/** Time of the last request; outside the class, so reopening the page keeps the pause. */
let lastSentAt = 0;

/**
 * Redeems gift codes for the lords on the visitor's list. The lists and results are stored on
 * their account; the codes go from this browser straight to the game, one at a time. The site's
 * login token is never sent there, because the interceptors skip other hosts.
 */
@Component({
  selector: 'app-gift-codes',
  standalone: true,
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: './gift-codes.component.html',
  styleUrls: ['./gift-codes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GiftCodesComponent {
  private readonly api = inject(ApiClient);
  private readonly http = inject(HttpClient);

  readonly maxLords = MAX_LORDS;
  readonly maxCodes = MAX_CODES;
  readonly dailyLimit = DAILY_LIMIT;
  readonly status = STATUS;
  readonly describe = describeAnswer;

  loaded = signal(false);
  loadError = signal<string | null>(null);
  lordsText = signal('');
  codesText = signal('');
  accepted = signal(false);
  attempts = signal<GiftAttempt[]>([]);
  service = signal<GiftService | null>(null);

  saving = signal(false);
  running = signal(false);
  stopping = signal(false);
  progress = signal('');
  message = signal('');
  error = signal<string | null>(null);

  readonly busy = computed(() => this.saving() || this.running());
  readonly lords = computed(() => parseLords(this.lordsText()));
  readonly codes = computed(() => [
    ...new Set(
      this.codesText()
        .split(/[\s,;]+/)
        .filter(Boolean)
    ),
  ]);
  readonly problem = computed(() => {
    const wrong = this.lords().find((l) => !/^[A-Z0-9]{5,20}$/.test(l.uid));
    if (wrong) return `"${wrong.uid}" is not a UID. Put the UID first.`;
    if (this.lords().length > MAX_LORDS)
      return `At most ${MAX_LORDS} lords fit on the list.`;
    if (this.codes().length > MAX_CODES)
      return `At most ${MAX_CODES} codes fit on the list.`;
    if (this.codes().some((code) => code.length > MAX_CODE_LENGTH))
      return 'One of the codes is too long.';
    return null;
  });
  /** Pairs of lord and code that still have to be sent. */
  readonly missing = computed(() => {
    const done = new Set(
      this.attempts()
        .filter((a) => FINAL.includes(a.status))
        .map((a) => pairKey(a.uid, a.code))
    );
    return this.codes().flatMap((code) =>
      this.lords()
        .filter((lord) => !done.has(pairKey(lord.uid, code)))
        .map((lord) => ({ lord, code }))
    );
  });
  readonly canStart = computed(
    () =>
      !this.busy() &&
      !this.problem() &&
      this.service() !== null &&
      this.accepted() &&
      this.missing().length > 0
  );
  readonly results = computed(() => {
    const names = new Map(this.lords().map((l) => [l.uid, l.name]));
    return this.attempts()
      .filter((a) => names.has(a.uid))
      .map((a) => ({ ...a, name: names.get(a.uid) || a.uid }));
  });

  /** Ends the current pause early. */
  private wake: (() => void) | null = null;

  constructor() {
    inject(SeoService).update(PAGE_SEO.giftCodes);
    // Leaving the page ends the run; a request already sent still saves its result.
    inject(DestroyRef).onDestroy(() => this.stop());
    void this.load();
  }

  async load(): Promise<void> {
    this.loadError.set(null);
    try {
      const saved = await firstValueFrom(this.api.giftCodes());
      this.lordsText.set(
        saved.lords.map((l) => `${l.uid} ${l.name}`.trim()).join('\n')
      );
      this.codesText.set(saved.codes.join('\n'));
      this.attempts.set(saved.attempts);
      this.service.set(saved.service);
      this.loaded.set(true);
    } catch (err) {
      this.loadError.set(apiErrorMessage(err));
    }
  }

  async save(): Promise<boolean> {
    if (this.busy() || this.problem()) return false;
    this.saving.set(true);
    this.error.set(null);
    this.message.set('');
    try {
      await firstValueFrom(
        this.api.saveGiftLists({ lords: this.lords(), codes: this.codes() })
      );
      this.message.set('Lists saved.');
      return true;
    } catch (err) {
      this.error.set(apiErrorMessage(err));
      return false;
    } finally {
      this.saving.set(false);
    }
  }

  stop(): void {
    if (!this.running()) return;
    this.stopping.set(true);
    this.wake?.();
  }

  async start(): Promise<void> {
    if (!this.canStart() || !(await this.save())) return;
    this.running.set(true);
    this.stopping.set(false);
    this.message.set('');
    try {
      // Fresh results from other devices, and the switch in case it was turned off.
      const { attempts, service } = await firstValueFrom(this.api.giftCodes());
      this.attempts.set(attempts);
      this.service.set(service);
      if (service) this.message.set(await this.run(service));
    } catch (err) {
      // Only our own API throws here, before anything was sent for that pair.
      this.error.set(`Stopped. ${apiErrorMessage(err)}`);
    } finally {
      this.running.set(false);
      this.progress.set('');
    }
  }

  private async run(service: GiftService): Promise<string> {
    const queue = this.missing();
    const badCodes = new Set<string>();
    const badUids = new Set<string>();
    let redeemed = 0;
    let mistakes = 0;
    const report = (reason: string): string =>
      `${reason} Redeemed now: ${redeemed}.`;

    for (const [index, { lord, code }] of queue.entries()) {
      // A code that failed for one lord fails for all, and the same goes for a wrong UID.
      if (badCodes.has(code) || badUids.has(lord.uid)) continue;
      if (this.attemptsToday() >= DAILY_LIMIT)
        return report(`Limit of ${DAILY_LIMIT} attempts in 24 hours reached.`);

      const step = `${index + 1} of ${queue.length}`;
      const name = lord.name || lord.uid;
      this.progress.set(`${step}: short pause…`);
      await this.pause();
      if (this.stopping()) return report('Stopped.');

      this.progress.set(`${step}: ${code} for ${name}…`);
      const result = await this.redeem(service, lord.uid, code);
      switch (result.status) {
        case 'Claimed':
          redeemed++;
          break;
        case 'BadCode':
          badCodes.add(code);
          break;
        case 'BadUid':
          badUids.add(lord.uid);
          break;
        case 'Unsure':
        case 'Blocked':
          return report(
            `Stopped at ${code} for ${name}. ${describeAnswer(result)}`
          );
      }
      const mistake = result.status === 'BadCode' || result.status === 'BadUid';
      mistakes = mistake ? mistakes + 1 : 0;
      if (mistakes >= MAX_MISTAKES)
        return report(
          `Stopped after ${MAX_MISTAKES} wrong codes or UIDs in a row. Check the lists.`
        );
    }
    return report('Done.');
  }

  /** Sends one code and never repeats it by itself. */
  private async redeem(
    service: GiftService,
    uid: string,
    code: string
  ): Promise<GiftResult> {
    // Stored first: if the page closes now, the attempt still shows up as unsure.
    await this.record(uid, code, { status: 'Unsure', answer: 'Sent' });
    const result = await this.send(service, uid, code);
    try {
      await this.record(uid, code, result);
    } catch {
      // It stays "unsure" on the account; the screen shows the real result.
    }
    return result;
  }

  private async send(
    service: GiftService,
    uid: string,
    code: string
  ): Promise<GiftResult> {
    lastSentAt = Date.now();
    try {
      const response = await firstValueFrom(
        this.http
          .post<unknown>(
            service.url,
            giftCodeRequest(uid, code, service.signSuffix),
            {
              observe: 'response',
            }
          )
          .pipe(timeout(TIMEOUT_MS))
      );
      return readAnswer(response.status, response.body);
    } catch (err) {
      return err instanceof HttpErrorResponse
        ? readAnswer(err.status, err.error)
        : readAnswer(0, null);
    }
  }

  private async record(
    uid: string,
    code: string,
    result: GiftResult
  ): Promise<void> {
    const attempt: GiftAttempt = {
      uid,
      code,
      ...result,
      attemptedAt: new Date().toISOString(),
    };
    this.attempts.update((list) => [
      attempt,
      ...list.filter((a) => a.uid !== uid || a.code !== code),
    ]);
    await firstValueFrom(this.api.saveGiftAttempt({ uid, code, ...result }));
  }

  private attemptsToday(): number {
    const since = Date.now() - DAY_MS;
    return this.attempts().filter((a) => Date.parse(a.attemptedAt) > since)
      .length;
  }

  /** Waits until 5 to 8 seconds have passed since the last request. */
  private pause(): Promise<void> {
    const gap = MIN_PAUSE_MS + Math.random() * (MAX_PAUSE_MS - MIN_PAUSE_MS);
    const wait = lastSentAt + gap - Date.now();
    if (wait <= 0 || this.stopping()) return Promise.resolve();
    return new Promise((resolve) => {
      const done = (): void => {
        clearTimeout(timer);
        this.wake = null;
        resolve();
      };
      const timer = setTimeout(done, wait);
      this.wake = done;
    });
  }
}

function pairKey(uid: string, code: string): string {
  return `${uid} ${code}`;
}

/** One lord per line: the UID, then an optional name. The first line wins when a UID repeats. */
function parseLords(text: string): GiftLord[] {
  const lords = new Map<string, GiftLord>();
  for (const line of text.split('\n')) {
    const [first, ...rest] = line.trim().split(/[\s,;]+/);
    const uid = first.toUpperCase();
    if (uid && !lords.has(uid))
      lords.set(uid, { uid, name: rest.join(' ').slice(0, 40).trim() });
  }
  return [...lords.values()];
}
