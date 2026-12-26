import { NavHubFact, NavHubTag } from '../../shared/nav-hub/nav-hub.schema';

/** Who competes for the main ranking or reward. */
export type EventType =
  'Individual' | 'Alliance' | 'Faction' | 'Server' | 'Team of 3';

type Fact = [label: string, value: string];

/** Titles an event is played for, in the colors the game gives them. */
const TITLE_TONES = {
  Earl: 'blue',
  Duke: 'purple',
  King: 'gold',
  Emperor: 'red',
  // Plural: the whole alliance gets them.
  Barons: 'brown',
  Viscounts: 'green',
} satisfies Record<string, NavHubTag['tone']>;
type Title = keyof typeof TITLE_TONES;
type DurationPerTitle = Partial<Record<Title, string>>;
interface SharedDuration {
  days: string;
  titles: Title[];
}

/** Four tiles fill two rows on a phone. */
const MAX_FACTS = 4;

interface EventFacts {
  /**
   * How long the event runs and the titles it is played for:
   * - `'3 days'` without titles,
   * - `{ Earl: '1–2 days', Duke: '2 days' }` when every title has its own length,
   * - `{ days: '4 days', titles: ['Duke', 'Barons'] }` when one event gives them all.
   */
  duration?: string | DurationPerTitle | SharedDuration;
  type?: EventType;
  /** What limits how much you play, under its name in the game: `['Stamina', 'Max 40 · +1 / 6 min']`. */
  energy?: Fact;
  /**
   * What decides this event, most important first. The second one shows only while
   * the duration, type or energy is unknown.
   */
  key: [Fact, Fact?];
}

const titleTag = (title: Title): NavHubTag => ({
  label: title,
  tone: TITLE_TONES[title],
});

function durationFact(
  duration: NonNullable<EventFacts['duration']>
): NavHubFact {
  const label = 'Duration';
  if (typeof duration === 'string') return { label, value: duration };
  if ('titles' in duration) {
    return { label, value: duration.days, tags: duration.titles.map(titleTag) };
  }
  const perTitle = Object.entries(duration) as [Title, string][];
  return {
    label,
    value: perTitle.map((entry) => entry.join(' ')).join(' · '),
    tagged: perTitle.map(([title, value]) => ({ tag: titleTag(title), value })),
  };
}

/**
 * Key facts in the same order for every event: duration, type, energy, then what matters most
 * in this one. Leave out what we don't know; never guess it.
 */
export function eventFacts(facts: EventFacts): NavHubFact[] {
  const { duration, type, energy, key } = facts;
  const fact = ([label, value]: Fact): NavHubFact => ({ label, value });
  const all = [
    duration ? durationFact(duration) : undefined,
    type && fact(['Type', type]),
    energy && fact(energy),
    ...key.map((entry) => entry && fact(entry)),
  ];
  return all.filter((entry) => entry !== undefined).slice(0, MAX_FACTS);
}
