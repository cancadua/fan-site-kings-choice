import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const emperorsJourneyInfo: EventInfo = {
  nav: {
    id: Event.EmperorsJourney,
    title: "Emperor's Journey",
    subtitle: 'Season for the highest titles',
    icon: 'trophy',
    banner: eventArtwork(Event.EmperorsJourney),
    facts: eventFacts({
      duration: { Duke: 'Weekly', Emperor: '4 weeks' },
      type: 'Individual',
      scope: ['Cross-Server'],
      key: [
        ['To move on', '9,000 a phase'],
        ['Journey Mode', '+10% points'],
      ],
    }),
  },
  seo: {
    title: "Emperor's Journey Event Guide",
    description:
      "King's Choice Emperor's Journey guide: how to pass the 9,000 point bar in each phase and when Journey Mode is worth its price.",
  },
};
