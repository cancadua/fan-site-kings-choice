import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const royalWarInfo: EventInfo = {
  nav: {
    id: Event.RoyalWar,
    title: 'Royal War',
    subtitle: 'Soldiers against rebels',
    icon: 'swords',
    tags: ['Server', 'Cross-Server', 'Short guide'],
    facts: [
      { icon: 'swords', label: 'Always open', value: 'Rebel Battlefield' },
      { icon: 'users', label: 'You send', value: 'Soldiers' },
    ],
  },
  seo: {
    title: 'Royal War Event Guide',
    description:
      "King's Choice Royal War tips: use the Rebel Battlefield all day and swap skills before each fight.",
  },
  short: true,
};
