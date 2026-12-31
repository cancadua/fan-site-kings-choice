import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const shadowOfTheWarrenInfo: EventInfo = {
  nav: {
    id: Event.ShadowOfTheWarren,
    title: 'Shadow of the Warren',
    subtitle: 'Village defense with allies',
    icon: 'layers',
    banner: eventArtwork(Event.ShadowOfTheWarren),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '2 days', King: '2 days' },
      type: 'Alliance',
      energy: ['Stamina', 'Max 80 · +10 / 30 min'],
      key: [
        ['Alliance points', 'Only in the warren'],
        ['Crystals', 'Hold for 3 minutes'],
      ],
    }),
  },
  seo: {
    title: 'Shadow of the Warren Event Guide',
    description:
      "King's Choice Shadow of the Warren guide: how to reach the warren first, which goblins to hit, when to use daggers and how to win crystals.",
  },
};
