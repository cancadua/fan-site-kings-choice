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
      key: [['What counts', 'Ruins held at the end']],
    }),
  },
  seo: {
    title: 'Battle of Ruins Event Guide',
    description:
      "King's Choice Battle of Ruins guide: points and guards of every ruin, what to save for the last hours and how to reach the top map.",
  },
};
