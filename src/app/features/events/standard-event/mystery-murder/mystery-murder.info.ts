import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const mysteryMurderInfo: EventInfo = {
  nav: {
    id: Event.MysteryMurder,
    title: 'Mystery Murder',
    subtitle: 'Detective puzzle event',
    icon: 'search',
    banner: eventArtwork(Event.MysteryMurder),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Individual',
      scope: ['Server', 'Cross-Server'],
      energy: ['Clues', 'Max 100 · +12 / 30 min'],
      key: [['To the next page', '2 keys']],
    }),
  },
  seo: {
    title: 'Mystery Murder Event Guide',
    description:
      "King's Choice Mystery Murder guide: how to open a page with fewer Clues, points per page, how fights are counted and which items beat the boss.",
  },
};
