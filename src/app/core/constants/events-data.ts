import { Event } from '../enums/events';

type EventData = Record<string, string> & {
  name: string;
  value: string;
  image: string;
};

export const EventsData: EventData[] = [
  {
    name: 'Uncharted Waters',
    value: Event.UnchartedWaters,
    image: 'assets/uncharted-waters.jpg',
  },
  {
    name: 'Reap What You Sow',
    value: Event.ReapWhatYouSow,
    image: '',
  },
  {
    name: 'Struggle for Supremacy',
    value: Event.StruggleForSupremacy,
    image: '',
  },
  {
    name: 'School of Athens',
    value: Event.SchoolOfAthens,
    image: '',
  },
  {
    name: 'Siege of the Undead',
    value: Event.SiegeOfTheUndead,
    image: '',
  },
  {
    name: 'Realm Revival',
    value: Event.RealmRevival,
    image: '',
  },
  {
    name: 'Spice Road',
    value: Event.SpiceRoad,
    image: '',
  },
  {
    name: 'Masquerade Ball',
    value: Event.MasqueradeBall,
    image: '',
  },
];
