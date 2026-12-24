import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const shadowOfTheWarrenInfo: EventInfo = {
  nav: {
    id: Event.ShadowOfTheWarren,
    title: 'Shadow of the Warren',
    subtitle: 'Village defense with allies',
    icon: 'layers',
    tags: ['Alliance', 'Short guide'],
    banner: eventArtwork(Event.ShadowOfTheWarren),
    facts: [
      { icon: 'users', label: 'Stage 1', value: 'Save the village' },
      { icon: 'gem', label: 'Stage 2', value: 'Explore the warrens' },
    ],
  },
  seo: {
    title: 'Shadow of the Warren Event Guide',
    description:
      "King's Choice Shadow of the Warren: what the two parts are and how to prepare your pets and stamina.",
  },
  short: true,
};
