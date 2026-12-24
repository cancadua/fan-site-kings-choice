import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const snowMountainExplorationInfo: EventInfo = {
  nav: {
    id: Event.SnowMountainExploration,
    title: 'Snow Mountain Exploration',
    subtitle: 'Faction climbing event',
    icon: 'mountain',
    facts: [
      { icon: 'users', label: 'Factions', value: 'Moon, Sun or Star' },
      { icon: 'trophy', label: 'Faction score', value: 'Most summons' },
      { icon: 'flame', label: 'Bonfire', value: 'Every 5 moves' },
    ],
  },
  seo: {
    title: 'Snow Mountain Exploration Event Guide',
    description:
      "King's Choice Snow Mountain Exploration guide: how factions score, why unfinished climbs are lost, and what to do with Ritual EXP and altar fragments.",
  },
};
