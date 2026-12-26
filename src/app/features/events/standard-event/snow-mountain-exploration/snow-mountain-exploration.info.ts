import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const snowMountainExplorationInfo: EventInfo = {
  nav: {
    id: Event.SnowMountainExploration,
    title: 'Snow Mountain Exploration',
    subtitle: 'Faction climbing event',
    icon: 'mountain',
    banner: eventArtwork(Event.SnowMountainExploration),
    facts: eventFacts({
      duration: { Duke: '3 days', King: '3 days' },
      type: 'Faction',
      energy: ['Stamina', 'Max 40 · +5 / 30 min'],
      key: [
        ['Faction score', 'Most summons'],
        ['Bonfire', 'Every 5 moves'],
      ],
    }),
  },
  seo: {
    title: 'Snow Mountain Exploration Event Guide',
    description:
      "King's Choice Snow Mountain Exploration guide: how factions score, why unfinished climbs are lost, and what to do with Ritual EXP and altar fragments.",
  },
};
