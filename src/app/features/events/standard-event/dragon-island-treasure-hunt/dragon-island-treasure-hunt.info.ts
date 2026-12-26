import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const dragonIslandTreasureHuntInfo: EventInfo = {
  nav: {
    id: Event.DragonIslandTreasureHunt,
    title: 'Dragon Island Treasure Hunt',
    subtitle: 'Sailing ranking event',
    icon: 'ship',
    banner: eventArtwork(Event.DragonIslandTreasureHunt),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Individual',
      energy: ['Stamina', 'Max 32 · +4 / 30 min'],
      key: [['Score', 'Crystals brought home']],
    }),
  },
  seo: {
    title: 'Dragon Island Treasure Hunt Event Guide',
    description:
      "King's Choice Dragon Island Treasure Hunt tips: bring ships home in time, use the right pet bloodline and choose the moment for treasure mode.",
  },
};
