import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const scarletBeautyInfo: EventInfo = {
  nav: {
    id: Event.ScarletBeauty,
    title: 'Scarlet Beauty',
    subtitle: 'Alliance monster hunt',
    icon: 'droplet',
    tags: ['Server', 'Cross-Server'],
    banner: eventArtwork(Event.ScarletBeauty),
    facts: [
      { icon: 'compass', label: 'Exploration', value: 'Max 40 · +1 / 6 min' },
      { icon: 'swords', label: 'Silver Swords', value: 'Max 20' },
      { icon: 'hourglass', label: 'Boss', value: '30 minutes' },
      { icon: 'trophy', label: 'Cross-Server', value: 'Top 150' },
    ],
  },
  seo: {
    title: 'Scarlet Beauty Event Guide',
    description:
      "King's Choice Scarlet Beauty guide: which monsters pay the most per Silver Sword, when to leave a target and how to use your allies' finds.",
  },
};
