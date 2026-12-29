import {
  DestroyRef,
  Signal,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

const STORAGE_PREFIX = 'kc.checklist.';

/** How often a checklist starts over by itself; ticks stay for good without it. */
export type Renewal = 'day' | 'week';

/** Date the current day or week started on, by the visitor's own calendar. */
export function periodStart(renewal: Renewal, now = new Date()): string {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // Weeks start on Monday (`getDay()` counts from Sunday).
  if (renewal === 'week') {
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  }
  return `${start.getFullYear()}-${start.getMonth() + 1}-${start.getDate()}`;
}

/**
 * Ticks of one checklist, remembered in this browser. Create it in a component's
 * constructor or field; `key` is read after the first render, an empty key stores nothing.
 */
export class ChecklistTicks {
  private readonly state = signal<ReadonlySet<string>>(new Set());
  readonly done: Signal<ReadonlySet<string>> = this.state.asReadonly();

  constructor(
    private readonly key: () => string,
    private readonly renewal: () => Renewal | undefined = () => undefined
  ) {
    const destroyRef = inject(DestroyRef);
    // Storage exists only in the browser (and can be blocked), so ticks load after render.
    afterNextRender(() => {
      this.load();
      // A page left open overnight starts the new day when the visitor comes back.
      const onVisible = (): void => {
        if (!document.hidden) this.load();
      };
      document.addEventListener('visibilitychange', onVisible);
      destroyRef.onDestroy(() =>
        document.removeEventListener('visibilitychange', onVisible)
      );
    });
  }

  toggle(id: string): void {
    const next = new Set(this.state());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.save(next);
  }

  reset(): void {
    this.save(new Set());
  }

  private load(): void {
    if (!this.key()) return;
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem(STORAGE_PREFIX + this.key()) ?? '[]'
      );
      this.state.set(new Set(this.current(saved)));
    } catch {
      // ignore unreadable or blocked storage
    }
  }

  /** Lasting lists are stored as `[ids]`, renewed ones as `{ period, done: [ids] }`. */
  private current(saved: unknown): string[] {
    const renewal = this.renewal();
    let ids = saved;
    if (renewal) {
      const { period, done } = (saved ?? {}) as Record<string, unknown>;
      ids = period === periodStart(renewal) ? done : [];
    }
    return Array.isArray(ids)
      ? ids.filter((id): id is string => typeof id === 'string')
      : [];
  }

  private save(done: ReadonlySet<string>): void {
    this.state.set(done);
    if (!this.key()) return;
    const renewal = this.renewal();
    const ids = [...done];
    try {
      localStorage.setItem(
        STORAGE_PREFIX + this.key(),
        JSON.stringify(
          renewal ? { period: periodStart(renewal), done: ids } : ids
        )
      );
    } catch {
      // ignore blocked storage
    }
  }
}
