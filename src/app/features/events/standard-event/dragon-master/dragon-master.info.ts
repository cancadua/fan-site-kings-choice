import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { EJ_SCORE_TAB, eventArtwork, EventInfo } from '../event-guide.schema';

export const dragonMasterInfo: EventInfo = {
  nav: {
    id: Event.DragonMaster,
    title: 'Dragon Master',
    subtitle: 'Dragon raising event',
    icon: 'flame',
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
      "King's Choice Dragon Master guide: save Magic Dust, merge eggs and stones, use the pet exploration and hold Dragon Mountain.",
  },
  extraTabs: [EJ_SCORE_TAB],
};
