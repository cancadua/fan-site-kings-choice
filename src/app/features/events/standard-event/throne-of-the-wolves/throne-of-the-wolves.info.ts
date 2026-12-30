import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const throneOfTheWolvesInfo: EventInfo = {
  nav: {
    id: Event.ThroneOfTheWolves,
    title: 'Throne of the Wolves',
    subtitle: 'Hunt for the Lupine King',
    icon: 'moon',
    tags: ['Short guide'],
    banner: eventArtwork(Event.ThroneOfTheWolves),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Individual',
      scope: ['Server', 'Cross-Server'],
      energy: ['Drumsticks', 'Max 64 · +8 / 30 min'],
      key: [['Prize', 'Become Lupine King']],
    }),
  },
  seo: {
    title: 'Throne of the Wolves Event Guide',
    description:
      "King's Choice Throne of the Wolves tips: read the damage preview, practice for free and know when you turn into a werewolf.",
  },
  short: true,
};
