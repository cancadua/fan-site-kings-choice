import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const magicTowerInfo: EventInfo = {
  nav: {
    id: Event.MagicTower,
    title: 'Magic Tower',
    subtitle: 'Push your luck in a tower',
    icon: 'levelUp',
    tags: ['Short guide'],
    banner: eventArtwork(Event.MagicTower),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Individual',
      energy: ['Energy', 'Max 40 · +5 / 30 min'],
      key: [
        ['Score', 'Magic Knowledge'],
        ['You upgrade', 'Runestones'],
      ],
    }),
  },
  seo: {
    title: 'Magic Tower Event Guide',
    description:
      "King's Choice Magic Tower: how the event works and how to decide when to leave the tower.",
  },
  short: true,
};
