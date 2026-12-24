import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const clashOfGloryInfo: EventInfo = {
  nav: {
    id: Event.ClashOfGlory,
    title: 'Clash of Glory',
    subtitle: 'Two orders, one winner',
    icon: 'shield',
    tags: ['Short guide'],
    facts: [
      { icon: 'users', label: 'Factions', value: 'Royal or Imperial' },
      { icon: 'trophy', label: 'Score', value: 'Glory Points' },
    ],
  },
  seo: {
    title: 'Clash of Glory Event Guide',
    description:
      "King's Choice Clash of Glory: how to choose between the Royal and Imperial Knights.",
  },
  short: true,
};
