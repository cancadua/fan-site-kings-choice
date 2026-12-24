import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const royalMineInfo: EventInfo = {
  nav: {
    id: Event.RoyalMine,
    title: 'Royal Mine',
    subtitle: 'Mining and raiding',
    icon: 'gem',
    tags: ['Server', 'Cross-Server', 'Short guide'],
    banner: eventArtwork(Event.RoyalMine),
    facts: [
      { icon: 'clock', label: 'Quick Mode', value: 'Off in the last hour' },
      { icon: 'swords', label: 'Practice', value: 'Same server' },
    ],
  },
  seo: {
    title: 'Royal Mine Event Guide',
    description:
      "King's Choice Royal Mine tips: practice battles that cost your friends nothing and the last-hour rule.",
  },
  short: true,
};
