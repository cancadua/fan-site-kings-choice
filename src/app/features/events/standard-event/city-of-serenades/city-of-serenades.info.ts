import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const cityOfSerenadesInfo: EventInfo = {
  nav: {
    id: Event.CityOfSerenades,
    title: 'City of Serenades',
    subtitle: 'Music contest for cities',
    icon: 'music',
    tags: ['Short guide'],
    banner: eventArtwork(Event.CityOfSerenades),
    facts: [
      { icon: 'users', label: 'Team', value: 'Factions' },
      { icon: 'calendar', label: 'New', value: 'December 2026' },
    ],
  },
  seo: {
    title: 'City of Serenades Event Guide',
    description:
      "King's Choice City of Serenades: first look at the new music event with factions and cities.",
  },
  short: true,
};
