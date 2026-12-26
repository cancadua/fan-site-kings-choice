import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const battleOfRuinsInfo: EventInfo = {
  nav: {
    id: Event.BattleOfRuins,
    title: 'Battle of Ruins',
    subtitle: 'Alliances fight for ruins',
    icon: 'map',
    tags: ['Cross-Server', 'Short guide'],
    banner: eventArtwork(Event.BattleOfRuins),
    facts: eventFacts({
      duration: { days: '4 days · 1 + 3', titles: ['Duke', 'Viscounts'] },
      type: 'Alliance',
      key: [
        ['Map', '6 or 12 alliances'],
        ['Battle Merit', 'Shared out daily'],
      ],
    }),
  },
  seo: {
    title: 'Battle of Ruins Event Guide',
    description:
      "King's Choice Battle of Ruins tips for alliance leaders: daily Battle Merit, Recruit Orders and map reading.",
  },
  short: true,
};
