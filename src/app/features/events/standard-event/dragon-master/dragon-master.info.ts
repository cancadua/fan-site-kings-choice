import { Event } from '../../../../core/enums/events';
import { EJ_SCORE_TAB, eventArtwork, EventInfo } from '../event-guide.schema';

export const dragonMasterInfo: EventInfo = {
  nav: {
    id: Event.DragonMaster,
    title: 'Dragon Master',
    subtitle: 'Dragon raising event',
    icon: 'flame',
    tags: ['Short guide'],
    banner: eventArtwork(Event.DragonMaster),
    facts: [
      { icon: 'calendar', label: 'Duration', value: 'Usually 2 days' },
      { icon: 'zap', label: 'Free energy', value: '290 a day' },
      { icon: 'layers', label: 'Dragons', value: '5 elements' },
      { icon: 'flame', label: 'Double stamina', value: 'From stage 5' },
    ],
  },
  seo: {
    title: 'Dragon Master Event Guide',
    description:
      "King's Choice Dragon Master tips: reach stage 5 quickly, combine matching Magic Stones and avoid outdated builds.",
  },
  short: true,
  extraTabs: [EJ_SCORE_TAB],
};
