import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const warForTheCrownInfo: EventInfo = {
  nav: {
    id: Event.WarForTheCrown,
    title: 'War for the Crown',
    subtitle: 'Troops and castle sieges',
    icon: 'flag',
    tags: ['Short guide'],
    banner: eventArtwork(Event.WarForTheCrown),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '2 days' },
      type: 'Alliance',
      scope: ['Cross-Server'],
      energy: ['Energy', 'Max 24 · +3 / 30 min'],
      key: [
        ['Score', 'Battle Merits'],
        ['Allies', 'Form a Union'],
      ],
    }),
  },
  seo: {
    title: 'War for the Crown Event Guide',
    description:
      "King's Choice War for the Crown tips: Union or Path of the Lone King, castle breaches and the Vanguard role.",
  },
  short: true,
};
