import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const emperorsJourneyInfo: EventInfo = {
  nav: {
    id: Event.EmperorsJourney,
    title: "Emperor's Journey",
    subtitle: 'Season for the highest titles',
    icon: 'trophy',
    tags: ['Cross-Server'],
    banner: eventArtwork(Event.EmperorsJourney),
    facts: [
      { icon: 'calendar', label: 'Season', value: '4 phases · 7 days each' },
      { icon: 'trophy', label: 'To move on', value: '9,000 points' },
      { icon: 'zap', label: 'Journey Mode', value: '+10% points' },
      { icon: 'hourglass', label: 'Decoration', value: 'Choose in 72 hours' },
    ],
  },
  seo: {
    title: "Emperor's Journey Event Guide",
    description:
      "King's Choice Emperor's Journey guide: how to pass the 9,000 point bar in each phase and when Journey Mode is worth its price.",
  },
};
