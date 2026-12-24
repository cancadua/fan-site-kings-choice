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
      type: 'Alliance',
      key: [
        ['Stage 1', 'Save the village'],
        ['Stage 2', 'Explore the warrens'],
      ],
    }),
  },
  seo: {
    title: 'Shadow of the Warren Event Guide',
    description:
      "King's Choice Shadow of the Warren: what the two parts are and how to prepare your pets and stamina.",
  },
  short: true,
};
