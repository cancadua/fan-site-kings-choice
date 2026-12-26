import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const cityOfSerenadesInfo: EventInfo = {
  nav: {
    id: Event.CityOfSerenades,
    title: 'City of Serenades',
    subtitle: 'Music contest for cities',
    icon: 'music',
    tags: ['Short guide'],
    banner: eventArtwork(Event.CityOfSerenades),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '2 days' },
      type: 'Faction',
      key: [['Cities won by', 'Gaining fans']],
    }),
  },
  seo: {
    title: 'City of Serenades Event Guide',
    description:
      "King's Choice City of Serenades: first look at the new music event with factions and cities.",
  },
  short: true,
};
