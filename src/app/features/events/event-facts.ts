import { NavHubFact } from '../../shared/nav-hub/nav-hub.schema';

/** Who competes for the main ranking or reward. */
export type EventType =
  'Individual' | 'Alliance' | 'Faction' | 'Server' | 'Team of 3';

type Fact = [label: string, value: string];

/** Leagues an event is played in, each with its own length. */
type League = 'Earl' | 'Duke' | 'King';
type DaysPerLeague = Partial<Record<League, string>>;

/** Four tiles fill two rows on a phone. */
const MAX_FACTS = 4;

interface EventFacts {
  /** How long the event runs, "3 days", or its days in every league, `{ Earl: '1–2', Duke: '2' }`. */
  duration?: string | DaysPerLeague;
  type?: EventType;
  /** What limits how much you play, under its name in the game: `['Stamina', 'Max 40 · +1 / 6 min']`. */
  energy?: Fact;
  /**
   * What decides this event, most important first. The second one shows only while
   * the duration, type or energy is unknown.
   */
  key: [Fact, Fact?];
}

/** Leagues of equal length share an entry: "Earl 1–2 · Duke, King 2 days". */
function daysText(days: DaysPerLeague): string {
  const leaguesByDays = new Map<string, string[]>();
  for (const [league, length] of Object.entries(days)) {
    leaguesByDays.set(length, [...(leaguesByDays.get(length) ?? []), league]);
  }
  const parts = [...leaguesByDays].map(
    ([length, leagues]) => `${leagues.join(', ')} ${length}`
  );
  // Word joiners and a no-break space keep "1–2 days" on one line.
  return `${parts.join(' · ')}\u00a0days`.replaceAll('–', '\u2060–\u2060');
}

/**
 * Key facts in the same order for every event: duration, type, energy, then what matters most
 * in this one. Leave out what we don't know; never guess it.
 */
export function eventFacts(facts: EventFacts): NavHubFact[] {
  const { duration, type, energy, key } = facts;
  const all: (Fact | undefined)[] = [
    duration
      ? [
          'Duration',
          typeof duration === 'string' ? duration : daysText(duration),
        ]
      : undefined,
    type ? ['Type', type] : undefined,
    energy,
    ...key,
  ];
  return all
    .filter((fact) => fact !== undefined)
    .slice(0, MAX_FACTS)
    .map(([label, value]) => ({ label, value }));
}
