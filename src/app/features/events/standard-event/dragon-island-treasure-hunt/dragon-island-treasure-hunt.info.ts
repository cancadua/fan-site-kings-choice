import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const dragonIslandTreasureHuntInfo: EventInfo = {
  nav: {
    id: Event.DragonIslandTreasureHunt,
    title: 'Dragon Island Treasure Hunt',
    subtitle: 'Sailing ranking event',
    icon: 'ship',
    banner: eventArtwork(Event.DragonIslandTreasureHunt),
    facts: [
      { icon: 'zap', label: 'Stamina', value: 'Max 32' },
      { icon: 'gem', label: 'You collect', value: 'Dragon Crystals' },
      { icon: 'ship', label: 'Counts only', value: 'Ships back home' },
    ],
  },
  seo: {
    title: 'Dragon Island Treasure Hunt Event Guide',
    description:
      "King's Choice Dragon Island Treasure Hunt tips: bring ships home in time, use the right pet bloodline and choose the moment for treasure mode.",
  },
};
