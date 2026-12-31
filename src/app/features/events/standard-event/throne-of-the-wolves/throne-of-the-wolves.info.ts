import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const throneOfTheWolvesInfo: EventInfo = {
  nav: {
    id: Event.ThroneOfTheWolves,
    title: 'Throne of the Wolves',
    subtitle: 'Hunt for the Lupine King',
    icon: 'moon',
    banner: eventArtwork(Event.ThroneOfTheWolves),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Individual',
      scope: ['Server', 'Cross-Server'],
      energy: ['Drumsticks', 'Max 64 · +8 / 30 min'],
      key: [
        ['Prize', 'Become Lupine King'],
        ['Attacks on the king', 'Up to 12 tears'],
      ],
    }),
  },
  seo: {
    title: 'Throne of the Wolves Event Guide',
    description:
      "King's Choice Throne of the Wolves guide: merge golden horns, skip stages, save 12 tears for the Lupine King and survive as king.",
  },
};
