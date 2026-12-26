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
} satisfies Record<string, NavHubTag['tone']>;
type Title = keyof typeof TITLE_TONES;
type DaysPerTitle = Partial<Record<Title, string>>;

/** Four tiles fill two rows on a phone. */
const MAX_FACTS = 4;

interface EventFacts {
  /** How long the event runs, "3 days", or the days it takes for every title it is played for: `{ Earl: '1–2', Duke: '2' }`. */
  duration?: string | DaysPerTitle;
  type?: EventType;
  /** What limits how much you play, under its name in the game: `['Stamina', 'Max 40 · +1 / 6 min']`. */
  energy?: Fact;
  /**
   * What decides this event, most important first. The second one shows only while
   * the duration, type or energy is unknown.
   */
  key: [Fact, Fact?];
}

/** One line per title: [Earl] 1–2 days, [Duke] 2 days. */
function durationPerTitle(days: DaysPerTitle): NavHubFact {
  const tagged = (Object.keys(days) as Title[]).map((title) => ({
    tag: { label: title, tone: TITLE_TONES[title] },
    value: `${days[title]} days`,
  }));
  return {
    label: 'Duration',
    value: tagged.map(({ tag, value }) => `${tag.label} ${value}`).join(' · '),
    tagged,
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
    typeof duration === 'string'
      ? fact(['Duration', duration])
      : duration && durationPerTitle(duration),
    type && fact(['Type', type]),
    energy && fact(energy),
    ...key.map((entry) => entry && fact(entry)),
  ];
  return all.filter((entry) => entry !== undefined).slice(0, MAX_FACTS);
}
