import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const shadowOfTheWarrenInfo: EventInfo = {
  nav: {
    id: Event.ShadowOfTheWarren,
    title: 'Shadow of the Warren',
    subtitle: 'Village defense with allies',
    icon: 'layers',
    tags: ['Short guide'],
    banner: eventArtwork(Event.ShadowOfTheWarren),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '2 days', King: '2 days' },
      type: 'Alliance',
      energy: ['Stamina', 'Max 80 · +10 / 30 min'],
      key: [['Two parts', 'Village, then warrens']],
    }),
  },
  seo: {
    title: 'Shadow of the Warren Event Guide',
    description:
      "King's Choice Shadow of the Warren: what the two parts are and how to prepare your pets and stamina.",
  },
  short: true,
};
