import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const allianceChessboardInfo: EventInfo = {
  nav: {
    id: Event.AllianceChessboard,
    title: 'Alliance Chessboard',
    subtitle: 'Alliance territory war',
    icon: 'grid',
    banner: eventArtwork(Event.AllianceChessboard),
    facts: eventFacts({
      duration: [['4 days · 1 + 3', 'Duke', 'Barons']],
      type: 'Alliance',
      scope: ['Cross-Server'],
      energy: ['Moves', 'Max 2 · 3 a day'],
      key: [
        ['Alliances', '16, then 8, then 4'],
        ['Points', 'Every 15 minutes'],
      ],
    }),
  },
  seo: {
    title: 'Alliance Chessboard Event Guide',
    description:
      "King's Choice Alliance Chessboard guide: how to keep knights from being cut off, never waste a move and hold the places that pay the most.",
  },
};
