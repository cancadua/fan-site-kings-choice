import { Event } from '../../core/enums/events';
import { ContentTab } from '../../shared/app-tabs/app-tabs.schema';
import { MasqueradeBallTabs } from './masquerade-ball/masquerade-ball.schema';
import { RealmRevivalTabs } from './realm-revival/realm-revival.schema';
import { ReapWhatYouSowTabs } from './reap-what-you-sow/reap-what-you-sow.schema';
import { SchoolOfAthensTabs } from './school-of-athens/school-of-athens.schema';
import { SpiceRoadTabs } from './spice-road/spice-road.schema';
import { SiegeOfTheUndeadTabs } from './siege-of-the-undead/siege-of-the-undead.schema';
import {
  SHORT_GUIDE_TABS,
  STANDARD_TABS,
} from './standard-event/event-guide.schema';
import { forStandardEvents } from './standard-event/standard-infos';
import { StruggleForSupremacyTabs } from './struggle-for-supremacy/struggle-for-supremacy.schema';
import { UnchartedWaterTabs } from './uncharted-waters/uncharted-waters.schema';

/** Tabs of every event guide, used for its URLs, prerendering, page titles and search. */
export const EVENT_TABS: Record<Event, ContentTab[]> = {
  [Event.UnchartedWaters]: UnchartedWaterTabs,
  [Event.ReapWhatYouSow]: ReapWhatYouSowTabs,
  [Event.StruggleForSupremacy]: StruggleForSupremacyTabs,
  [Event.SchoolOfAthens]: SchoolOfAthensTabs,
  [Event.SiegeOfTheUndead]: SiegeOfTheUndeadTabs,
  [Event.RealmRevival]: RealmRevivalTabs,
  [Event.SpiceRoad]: SpiceRoadTabs,
  [Event.MasqueradeBall]: MasqueradeBallTabs,
  ...forStandardEvents((info) => [
    ...(info.short ? SHORT_GUIDE_TABS : STANDARD_TABS),
    ...(info.extraTabs ?? []),
  ]),
};

/** URL of an event guide (its default tab). */
export const eventPath = (event: Event): string => `/events/${event}`;
