import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const allianceChessboardInfo: EventInfo = {
  nav: {
    id: Event.AllianceChessboard,
    title: 'Alliance Chessboard',
    subtitle: 'Alliance territory war',
    icon: 'grid',
    tags: ['Cross-Server', 'Short guide'],
    facts: [
      { icon: 'users', label: 'Matched by', value: 'Alliance, not kingdom' },
      { icon: 'shield', label: 'Marks', value: 'Leader and deputy' },
    ],
  },
  seo: {
    title: 'Alliance Chessboard Event Guide',
    description:
      "King's Choice Alliance Chessboard tips: scout during the truce, use marks well and spread your knights.",
  },
  short: true,
};
