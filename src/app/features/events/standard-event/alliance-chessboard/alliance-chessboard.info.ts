import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const allianceChessboardInfo: EventInfo = {
  nav: {
    id: Event.AllianceChessboard,
    title: 'Alliance Chessboard',
    subtitle: 'Alliance territory war',
    icon: 'grid',
    tags: ['Cross-Server'],
    banner: eventArtwork(Event.AllianceChessboard),
    facts: [
      { icon: 'calendar', label: 'Duration', value: '4 days · 1 + 3' },
      { icon: 'users', label: 'Alliances', value: '16, then 8, then 4' },
      { icon: 'zap', label: 'Moves', value: 'Max 2 per knight' },
      { icon: 'coins', label: 'Points', value: 'Every 15 minutes' },
    ],
  },
  seo: {
    title: 'Alliance Chessboard Event Guide',
    description:
      "King's Choice Alliance Chessboard guide: how to keep knights from being cut off, never waste a move and hold the places that pay the most.",
  },
};
