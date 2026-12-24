import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const battleOfRuinsInfo: EventInfo = {
  nav: {
    id: Event.BattleOfRuins,
    title: 'Battle of Ruins',
    subtitle: 'Alliances fight for ruins',
    icon: 'map',
    tags: ['Cross-Server', 'Alliance', 'Short guide'],
    banner: eventArtwork(Event.BattleOfRuins),
    facts: [
      { icon: 'users', label: 'Map', value: '6 or 12 alliances' },
      { icon: 'trophy', label: 'Shared out', value: 'Battle Merit, daily' },
    ],
  },
  seo: {
    title: 'Battle of Ruins Event Guide',
    description:
      "King's Choice Battle of Ruins tips for alliance leaders: daily Battle Merit, Recruit Orders and map reading.",
  },
  short: true,
};
