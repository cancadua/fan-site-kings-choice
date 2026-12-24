import { NavHubFact } from '../../shared/nav-hub/nav-hub.schema';

/** Who competes for the main ranking or reward. */
export type EventType =
  'Individual' | 'Alliance' | 'Faction' | 'Server' | 'Team of 3';

type Fact = [label: string, value: string];

/** Four tiles fill two rows on a phone. */
const MAX_FACTS = 4;

interface EventFacts {
  /** How long the event runs, e.g. "3 days". */
  duration?: string;
  type?: EventType;
  /** What limits how much you play, under its name in the game: `['Stamina', 'Max 40 · +1 / 6 min']`. */
  energy?: Fact;
  /**
   * What decides this event, most important first. The second one shows only while
   * the duration, type or energy is unknown.
   */
  key: [Fact, Fact?];
}

/**
 * Key facts in the same order for every event: duration, type, energy, then what matters most
 * in this one. Leave out what we don't know; never guess it.
 */
export function eventFacts(facts: EventFacts): NavHubFact[] {
  const { duration, type, energy, key } = facts;
  const all: (Fact | undefined)[] = [
    duration ? ['Duration', duration] : undefined,
    type ? ['Type', type] : undefined,
    energy,
    ...key,
  ];
  return all
    .filter((fact) => fact !== undefined)
    .slice(0, MAX_FACTS)
    .map(([label, value]) => ({ label, value }));
}
