import { Event } from '../../../../core/enums/events';
import { eventArtwork, EventInfo } from '../event-guide.schema';

export const mysteriousDesertInfo: EventInfo = {
  nav: {
    id: Event.MysteriousDesert,
    title: 'Mysterious Desert',
    subtitle: 'Jewels, bosses and ruins',
    icon: 'sun',
    tags: ['Alliance', 'Short guide'],
    banner: eventArtwork(Event.MysteriousDesert),
    facts: [
      { icon: 'swords', label: 'Battle limit', value: '25 rounds' },
      { icon: 'gem', label: 'You collect', value: 'Jewels' },
    ],
  },
  seo: {
    title: 'Mysterious Desert Event Guide',
    description:
      "King's Choice Mysterious Desert tips: beat the 25-round limit, change Jewels per boss and time Journey Mode.",
  },
  short: true,
};
