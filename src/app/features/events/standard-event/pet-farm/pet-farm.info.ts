import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const petFarmInfo: EventInfo = {
  nav: {
    id: Event.PetFarm,
    title: 'Pet Farm',
    subtitle: 'Pet harvest ranking event',
    icon: 'paw',
    banner: eventArtwork(Event.PetFarm),
    facts: [
      { icon: 'sprout', label: 'Manor', value: '5 crops at a time' },
      { icon: 'clock', label: 'Crops stay', value: '2 hours' },
      { icon: 'trophy', label: 'Best crop', value: '1,200 points' },
    ],
  },
  seo: {
    title: 'Pet Farm Event Guide',
    description:
      "King's Choice Pet Farm guide: how four trained pets cover all ten crops, which levels to collect and when to leave a fight over a crop.",
  },
};
