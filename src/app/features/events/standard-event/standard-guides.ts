import { Event } from '../../../core/enums/events';
import { EventGuide } from './event-guide.schema';
import { StandardEvent } from './standard-infos';
import { warOfTheLionsGuide } from './war-of-the-lions/war-of-the-lions.guide';

/** Guide texts. Kept apart from the infos so they load only with the event pages. */
export const STANDARD_GUIDES: Record<StandardEvent, EventGuide> = {
  [Event.WarOfTheLions]: warOfTheLionsGuide,
};
