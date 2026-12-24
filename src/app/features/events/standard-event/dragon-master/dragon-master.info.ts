import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const dragonMasterInfo: EventInfo = {
  nav: {
    id: Event.DragonMaster,
    title: 'Dragon Master',
    subtitle: 'Dragon raising event',
    icon: 'flame',
    tags: ['Short guide'],
    facts: [
      { icon: 'layers', label: 'Dragons', value: '5 elements' },
      { icon: 'zap', label: 'Double stamina', value: 'From stage 5' },
    ],
  },
  seo: {
    title: 'Dragon Master Event Guide',
    description:
      "King's Choice Dragon Master tips: reach stage 5 quickly, combine matching Magic Stones and avoid outdated builds.",
  },
  short: true,
};
