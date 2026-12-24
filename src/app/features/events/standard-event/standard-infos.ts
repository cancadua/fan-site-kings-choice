import { Event } from '../../../core/enums/events';
import { EventInfo } from './event-guide.schema';
import { warOfTheLionsInfo } from './war-of-the-lions/war-of-the-lions.info';

/** Events built from the shared template, in the order the site lists them. */
export const STANDARD_INFOS = {
  [Event.WarOfTheLions]: warOfTheLionsInfo,
} satisfies Partial<Record<Event, EventInfo>>;

export type StandardEvent = keyof typeof STANDARD_INFOS;

/** One value per standard event, e.g. its SEO texts or its tabs. */
export function forStandardEvents<T>(
  pick: (info: EventInfo) => T
): Record<StandardEvent, T> {
  return Object.fromEntries(
    Object.entries(STANDARD_INFOS).map(([event, info]) => [event, pick(info)])
  ) as Record<StandardEvent, T>;
}
