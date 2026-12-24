import { Event } from '../../../../core/enums/events';
import { EventInfo } from '../event-guide.schema';

export const clashOfChariotsInfo: EventInfo = {
  nav: {
    id: Event.ClashOfChariots,
    title: 'Clash of Chariots',
    subtitle: 'Daily team race',
    icon: 'wheel',
    tags: ['Teams', 'Short guide'],
    facts: [
      { icon: 'users', label: 'Format', value: 'Teams' },
      { icon: 'clock', label: 'Rhythm', value: 'Every day' },
    ],
  },
  seo: {
    title: 'Clash of Chariots Event Guide',
    description:
      "King's Choice Clash of Chariots tips: keep the team active, read the mileage and use the event store.",
  },
  short: true,
};
