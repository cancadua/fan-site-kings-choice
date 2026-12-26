import { Event } from '../../../../core/enums/events';
import { eventFacts } from '../../event-facts';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const mysteriousDesertInfo: EventInfo = {
  nav: {
    id: Event.MysteriousDesert,
    title: 'Mysterious Desert',
    subtitle: 'Jewels, bosses and ruins',
    icon: 'sun',
    tags: ['Short guide'],
    banner: eventArtwork(Event.MysteriousDesert),
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days', King: '2 days' },
      type: 'Alliance',
      energy: ['Stamina', 'Max 40 · +5 / 30 min'],
      key: [['Battle limit', '25 rounds']],
    }),
  },
  seo: {
    title: 'Mysterious Desert Event Guide',
    description:
      "King's Choice Mysterious Desert tips: beat the 25-round limit, change Jewels per boss and time Journey Mode.",
  },
  short: true,
};
