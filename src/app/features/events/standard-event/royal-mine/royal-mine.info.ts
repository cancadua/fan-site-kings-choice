import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const royalMineInfo: EventInfo = {
  nav: {
    id: Event.RoyalMine,
    title: 'Royal Mine',
    subtitle: 'Mining and raiding',
    icon: 'gem',
    tags: ['Short guide'],
    banner: eventArtwork(Event.RoyalMine),
    facts: eventFacts({
      duration: { Duke: '1–2 days' },
      type: 'Individual',
      scope: ['Server', 'Cross-Server'],
      energy: ['Stamina', 'Max 40 · +1 / 6 min'],
      key: [
        ['Quick Mode', 'Off in the last hour'],
        ['Practice', 'Same server'],
      ],
    }),
  },
  seo: {
    title: 'Royal Mine Event Guide',
    description:
      "King's Choice Royal Mine tips: practice battles that cost your friends nothing and the last-hour rule.",
  },
  short: true,
};
