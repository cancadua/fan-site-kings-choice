import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const royalEncountersInfo: EventInfo = {
  nav: {
    id: Event.RoyalEncounters,
    title: 'Royal Encounters',
    subtitle: 'Board game with mounts',
    icon: 'dice',
    tags: ['Short guide'],
    facts: [
      { icon: 'trophy', label: 'Prize', value: 'Themed mounts' },
      { icon: 'calendar', label: 'New', value: 'December 2026' },
    ],
  },
  seo: {
    title: 'Royal Encounters Event Guide',
    description:
      "King's Choice Royal Encounters: first look at the new board event with laps and themed mounts.",
  },
  short: true,
};
