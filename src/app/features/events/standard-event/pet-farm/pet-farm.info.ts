import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const petFarmInfo: EventInfo = {
  nav: {
    id: Event.PetFarm,
    title: 'Pet Farm',
    subtitle: 'Pet harvest ranking event',
    icon: 'paw',
    banner: eventArtwork(Event.PetFarm),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Individual',
      energy: ['Energy', 'Max 12 · +2 / 30 min'],
      key: [
        ['Best crop', '1,200 points'],
        ['Crops stay', '2 hours'],
      ],
    }),
  },
  seo: {
    title: 'Pet Farm Event Guide',
    description:
      "King's Choice Pet Farm guide: how four trained pets cover all ten crops, which levels to collect and when to leave a fight over a crop.",
  },
};
