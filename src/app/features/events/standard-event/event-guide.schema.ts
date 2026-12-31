import { Event } from '../../../core/enums/events';
import { ContentTab } from '../../../shared/app-tabs/app-tabs.schema';
import { ContentFigure, ContentTable } from '../../../shared/event-content';
import {
  NavHubBanner,
  NavHubItem,
} from '../../../shared/nav-hub/nav-hub.schema';

/** Name, facts and artwork of a standard event. Loaded on the home page, so keep it small. */
export interface EventInfo {
  nav: NavHubItem<Event>;
  /** Title and description for search engines. */
  seo: { title: string; description: string };
  /**
   * A short guide: one page with the little we can confirm. It stays out of the home page,
   * the sitemap and search engines until it grows into a full guide.
   */
  short?: boolean;
  /** Not listed, searchable or in search engines; the page still opens from a direct link. */
  hidden?: boolean;
  /** Tabs after the usual ones, for events with a tool of their own. */
  extraTabs?: ContentTab[];
}

/**
 * Artwork in `assets/img/events/<event-id>/`: banner.webp, card.webp and og.jpg.
 * The page header is far wider than the art; `focus` keeps faces near the top in view.
 */
export function eventArtwork(event: Event, focus = '60% 5%'): NavHubBanner {
  const folder = `assets/img/events/${event}`;
  return {
    src: `${folder}/banner.webp`,
    width: 1672,
    height: 941,
    focus,
    card: `${folder}/card.webp`,
    og: { src: `${folder}/og.jpg`, width: 1200, height: 630 },
  };
}

/**
 * A titled block of a guide. Texts may mark glossary terms as `[[key]]` or
 * `[[key|words shown]]`, see `core/constants/glossary.ts`.
 */
export interface GuideBlock {
  heading: string;
  text?: string;
  points?: string[];
  /** A cut from a game screen, for what words cannot show. */
  figure?: ContentFigure;
  /** Numbers to compare, shown under the points. Rules only. */
  table?: ContentTable;
  note?: string;
}

/**
 * Content of a standard event: a short introduction, the few rules that decide the result
 * and tips that are not obvious from the game itself.
 */
export interface EventGuide {
  /** What the event is about, in one or two sentences of our own. */
  intro: string;
  /** Only rules and numbers a player needs to plan with. Never the in-game description. */
  rules: GuideBlock[];
  /** The Smart play checklist, for players who already know the basics. */
  tips: GuideBlock[];
  /** Where the numbers come from, and which of them still need checking. */
  source: string;
}

/** Both tabs every standard event has. */
export const STANDARD_TABS: ContentTab[] = [
  { label: 'Basic information', value: 'basic-information' },
  { label: 'Smart play', value: 'smart-play' },
];

/** Calculator of Journey Points, see `events/ej-score/ej-scores.ts`. */
export const EJ_SCORE_TAB: ContentTab = {
  label: 'EJ Score',
  value: 'ej-score',
};

/** A short guide has everything on one page. */
export const SHORT_GUIDE_TABS: ContentTab[] = STANDARD_TABS.slice(0, 1);

interface GuideSize {
  rules: readonly [min: number, max: number];
  tips: readonly [min: number, max: number];
}

const FULL: GuideSize = { rules: [2, 5], tips: [5, 8] };
const SHORT: GuideSize = { rules: [1, 2], tips: [2, 4] };

const LIMITS = {
  intro: 220,
  points: 4,
  sentenceBlock: 260,
  marks: 7,
} as const;

/**
 * Keeps guides short: throws when one outgrows the limits. Every guide is prerendered,
 * so a guide that is too long fails the build and never reaches the site.
 */
export function defineGuide(name: string, guide: EventGuide): EventGuide {
  return checkGuide(name, guide, FULL);
}

/** For events with little confirmed information: fewer rules and tips, never guesses. */
export function defineShortGuide(name: string, guide: EventGuide): EventGuide {
  return checkGuide(name, guide, SHORT);
}

function checkGuide(
  name: string,
  guide: EventGuide,
  size: GuideSize
): EventGuide {
  const fail = (problem: string): never => {
    throw new Error(`Guide "${name}": ${problem}`);
  };
  const [minRules, maxRules] = size.rules;
  const [minTips, maxTips] = size.tips;

  if (guide.intro.length > LIMITS.intro)
    fail(`the intro is over ${LIMITS.intro} characters`);
  if (guide.rules.length < minRules || guide.rules.length > maxRules)
    fail(`use ${minRules}–${maxRules} rule sections`);
  if (guide.tips.length < minTips || guide.tips.length > maxTips)
    fail(`use ${minTips}–${maxTips} tips`);

  for (const block of [...guide.rules, ...guide.tips]) {
    const points = block.points ?? [];
    if (!block.text && !points.length) fail(`"${block.heading}" is empty`);
    if (block.table?.rows.some((r) => r.length !== block.table?.columns.length))
      fail(`the table in "${block.heading}" has rows of different length`);
    if (points.length > LIMITS.points)
      fail(`"${block.heading}" has over ${LIMITS.points} points`);
    if ((block.figure?.marks.length ?? 0) > LIMITS.marks)
      fail(`the picture in "${block.heading}" has over ${LIMITS.marks} marks`);
    for (const text of [block.text ?? '', block.note ?? '', ...points])
      if (text.length > LIMITS.sentenceBlock)
        fail(
          `"${block.heading}" has a text over ${LIMITS.sentenceBlock} characters`
        );
  }
  return guide;
}
