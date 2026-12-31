import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const warForTheCrownInfo: EventInfo = {
  nav: {
    id: Event.WarForTheCrown,
    title: 'War for the Crown',
    subtitle: 'Troops and castle sieges',
    icon: 'flag',
    banner: eventArtwork(Event.WarForTheCrown),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '2 days' },
      type: 'Alliance',
      scope: ['Cross-Server'],
      energy: ['Troops', 'Max 24 · +3 / 30 min'],
      key: [
        ['Score', 'Battle Merits'],
        ['Allies', 'Form a Union'],
      ],
    }),
  },
  seo: {
    title: 'War for the Crown Event Guide',
    description:
      "King's Choice War for the Crown guide: troop types, training rating, walls and rebels, Unions and when to use Souls of Glory.",
  },
};
