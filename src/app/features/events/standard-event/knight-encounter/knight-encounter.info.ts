import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const knightEncounterInfo: EventInfo = {
  nav: {
    id: Event.KnightEncounter,
    title: 'Knight Encounter',
    subtitle: 'Cocktails for a rare knight',
    icon: 'martini',
    banner: eventArtwork(Event.KnightEncounter),
    facts: [
      { icon: 'trophy', label: 'Goal', value: '100 Affection' },
      { icon: 'zap', label: 'Free mixes', value: '8 a day' },
      { icon: 'crown', label: 'Best score', value: 'Exactly 21' },
      { icon: 'calendar', label: 'Returns', value: 'Every few months' },
    ],
  },
  seo: {
    title: 'Knight Encounter Event Guide',
    description:
      "King's Choice Knight Encounter guide: the best score to stop at, when Exquisite Cocktails are worth their Gold and how much Affection you get for free.",
  },
};
