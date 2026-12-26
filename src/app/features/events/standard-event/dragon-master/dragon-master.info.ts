import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { EJ_SCORE_TAB, eventArtwork, EventInfo } from '../event-guide.schema';

export const dragonMasterInfo: EventInfo = {
  nav: {
    id: Event.DragonMaster,
    title: 'Dragon Master',
    subtitle: 'Dragon raising event',
    icon: 'flame',
    tags: ['Short guide'],
    banner: eventArtwork(Event.DragonMaster),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Individual',
      energy: ['Energy', '290 free a day'],
      key: [['Double stamina', 'From stage 5']],
    }),
  },
  seo: {
    title: 'Dragon Master Event Guide',
    description:
      "King's Choice Dragon Master tips: reach stage 5 quickly, combine matching Magic Stones and avoid outdated builds.",
  },
  short: true,
  extraTabs: [EJ_SCORE_TAB],
};
