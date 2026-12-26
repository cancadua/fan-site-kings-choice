import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const scarletBeautyInfo: EventInfo = {
  nav: {
    id: Event.ScarletBeauty,
    title: 'Scarlet Beauty',
    subtitle: 'Castle monster hunt',
    icon: 'droplet',
    banner: eventArtwork(Event.ScarletBeauty),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '2 days', King: '2 days' },
      type: 'Individual',
      scope: ['Server', 'Cross-Server'],
      energy: ['Exploration', 'Max 40 · +1 / 6 min'],
      key: [
        ['Silver Swords', 'Max 20'],
        ['Cross-Server', 'Top 150'],
      ],
    }),
  },
  seo: {
    title: 'Scarlet Beauty Event Guide',
    description:
      "King's Choice Scarlet Beauty guide: which monsters pay the most per Silver Sword, when to leave a target and how to use your allies' finds.",
  },
};
