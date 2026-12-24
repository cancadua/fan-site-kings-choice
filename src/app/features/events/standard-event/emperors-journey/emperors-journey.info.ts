import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const emperorsJourneyInfo: EventInfo = {
  nav: {
    id: Event.EmperorsJourney,
    title: "Emperor's Journey",
    subtitle: 'Season for the highest titles',
    icon: 'trophy',
    tags: ['Cross-Server', 'Short guide'],
    facts: [
      { icon: 'crown', label: 'Titles', value: 'Emperor, Commander' },
      { icon: 'hourglass', label: 'Decoration', value: 'Choose in 72 hours' },
    ],
  },
  seo: {
    title: "Emperor's Journey Event Guide",
    description:
      "King's Choice Emperor's Journey: how Journey Mode really works and when to turn it on.",
  },
  short: true,
};
