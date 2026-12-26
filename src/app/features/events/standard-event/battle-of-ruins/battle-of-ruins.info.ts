import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const battleOfRuinsInfo: EventInfo = {
  nav: {
    id: Event.BattleOfRuins,
    title: 'Battle of Ruins',
    subtitle: 'Alliances fight for ruins',
    icon: 'map',
    banner: eventArtwork(Event.BattleOfRuins),
    facts: eventFacts({
      duration: [['4 days · 1 + 3', 'Duke', 'Viscounts']],
      type: 'Alliance',
      scope: ['Cross-Server'],
      energy: ['Soldiers', 'Refill by lord level'],
      key: [['Map', '6 or 12 alliances']],
    }),
  },
  seo: {
    title: 'Battle of Ruins Event Guide',
    description:
      "King's Choice Battle of Ruins guide: how soldiers and camps work, how to take ruins from stronger alliances and reach the top map.",
  },
};
