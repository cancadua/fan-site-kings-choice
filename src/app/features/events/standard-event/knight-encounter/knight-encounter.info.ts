import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const knightEncounterInfo: EventInfo = {
  nav: {
    id: Event.KnightEncounter,
    title: 'Knight Encounter',
    subtitle: 'Cocktails for a rare knight',
    icon: 'martini',
    banner: eventArtwork(Event.KnightEncounter),
    facts: eventFacts({
      duration: '5 days',
      type: 'Individual',
      energy: ['Free mixes', '8 a day'],
      key: [
        ['Goal', '100 Affection'],
        ['Best score', 'Exactly 21'],
      ],
    }),
  },
  seo: {
    title: 'Knight Encounter Event Guide',
    description:
      "King's Choice Knight Encounter guide: the best score to stop at, when Exquisite Cocktails are worth their Gold and how much Affection you get for free.",
  },
  // Not a classic event like the others.
  hidden: true,
};
