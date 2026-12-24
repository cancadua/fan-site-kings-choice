import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const warOfTheLionsInfo: EventInfo = {
  nav: {
    id: Event.WarOfTheLions,
    title: 'War of the Lions',
    subtitle: 'Server fortress war',
    icon: 'castle',
    tags: ['Cross-Server'],
    banner: eventArtwork(Event.WarOfTheLions),
    facts: [
      { icon: 'calendar', label: 'Duration', value: '4 days · 1 + 3' },
      { icon: 'users', label: 'Fortress War', value: 'Top 100 per server' },
      { icon: 'shield', label: 'Knights', value: '3 attack · 3 defend' },
      { icon: 'zap', label: 'War Bugles', value: 'Max 20 · +1 / 12 min' },
    ],
  },
  seo: {
    title: 'War of the Lions Event Guide',
    description:
      "King's Choice War of the Lions guide: which knights to save, which chests to hold, when a Rally Horn target pays off and how Gold buys the most attacks.",
  },
};
