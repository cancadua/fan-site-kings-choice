import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const warOfTheLionsInfo: EventInfo = {
  nav: {
    id: Event.WarOfTheLions,
    title: 'War of the Lions',
    subtitle: 'Server fortress war',
    icon: 'castle',
    banner: eventArtwork(Event.WarOfTheLions),
    facts: eventFacts({
      duration: { Earl: 'Day 1', Duke: 'Days 2–4', King: 'Days 2–4' },
      type: 'Whole server',
      scope: ['Cross-Server'],
      energy: ['War Bugles', 'Max 20 · +1 / 12 min'],
      key: [
        ['Fortress War', 'Top 100 per server'],
        ['Knights', '3 attack · 3 defend'],
      ],
    }),
  },
  seo: {
    title: 'War of the Lions Event Guide',
    description:
      "King's Choice War of the Lions guide: which knights to save, which chests to hold, when a Rally Horn target pays off and how Gold buys the most attacks.",
  },
};
