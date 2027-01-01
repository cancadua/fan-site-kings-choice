import { Event } from '../../core/enums/events';
import { NavHubItem } from '../../shared/nav-hub/nav-hub.schema';
import { eventFacts } from './event-facts';
import {
  forStandardEvents,
  isHiddenEvent,
} from './standard-event/standard-infos';

const EVENTS: NavHubItem<Event>[] = [
  {
    id: Event.UnchartedWaters,
    reviewed: '2027-01-01',
    title: 'Uncharted Waters',
    subtitle: 'Trade & plunder event',
    icon: 'compass',
    banner: {
      src: 'assets/img/events/uncharted-waters/banner.webp',
      width: 1672,
      height: 941,
      card: 'assets/img/events/uncharted-waters/card.webp',
      og: {
        src: 'assets/img/events/uncharted-waters/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: [['3 days', 'Duke', 'Viscounts']],
      type: 'Alliance',
      scope: ['Cross-Server'],
      energy: ['Supply Barrels', 'Max 10 · +1 / 30 min'],
      key: [['Entry', 'Alliance with vouchers']],
    }),
  },
  {
    id: Event.ReapWhatYouSow,
    reviewed: '2026-12-30',
    title: 'Reap What You Sow',
    subtitle: 'Flora & fauna event',
    icon: 'sprout',
    banner: {
      src: 'assets/img/events/reap-what-you-sow/banner.webp',
      width: 1672,
      height: 941,
      card: 'assets/img/events/reap-what-you-sow/card.webp',
      og: {
        src: 'assets/img/events/reap-what-you-sow/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: [
        ['1–2 days', 'Earl', 'Barons'],
        ['1–2 days', 'Duke', 'Viscounts'],
      ],
      type: 'Alliance',
      scope: ['Server', 'Cross-Server'],
      energy: ['Stamina', 'Max 28 · +4 / 30 min'],
      key: [['Crop rarities', '8 tiers']],
    }),
  },
  {
    id: Event.StruggleForSupremacy,
    reviewed: '2026-10-31',
    title: 'Struggle for Supremacy',
    subtitle: 'Alliance season event',
    icon: 'crown',
    banner: {
      src: 'assets/img/events/struggle-for-supremacy/banner.webp',
      width: 1920,
      height: 1080,
      card: 'assets/img/events/struggle-for-supremacy/card.webp',
      og: {
        src: 'assets/img/events/struggle-for-supremacy/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: [
        ['Weekly', 'Duke', 'Viscounts'],
        ['4 weeks', 'Emperor', 'Earls'],
      ],
      type: 'Alliance',
      scope: ['Cross-Server'],
      key: [['Eligibility', 'Top 110 by power']],
    }),
  },
  {
    id: Event.SchoolOfAthens,
    reviewed: '2026-10-31',
    title: 'School of Athens',
    subtitle: '3-player team event',
    icon: 'book',
    banner: {
      src: 'assets/img/events/school-of-athens/banner.webp',
      width: 1672,
      height: 941,
      card: 'assets/img/events/school-of-athens/card.webp',
      og: {
        src: 'assets/img/events/school-of-athens/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '1–2 days' },
      type: 'Team of 3',
      scope: ['Server', 'Cross-Server'],
      energy: ['Stamina', 'Max 40 · +1 / 6 min'],
      key: [['Floors', '3 · PvP on the top']],
    }),
  },
  {
    id: Event.SiegeOfTheUndead,
    reviewed: '2026-10-31',
    title: 'Siege of the Undead',
    subtitle: 'Alliance defense event',
    icon: 'skull',
    banner: {
      src: 'assets/img/events/siege-of-the-undead/banner.webp',
      width: 1672,
      height: 941,
      card: 'assets/img/events/siege-of-the-undead/card.webp',
      og: {
        src: 'assets/img/events/siege-of-the-undead/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: [
        ['1–2 days', 'Earl', 'Barons'],
        ['2 days', 'Duke', 'Viscounts'],
      ],
      type: 'Alliance',
      scope: ['Server', 'Cross-Server'],
      energy: ['Energy', 'Max 1,680 · up to +330 / 30 min'],
      key: [
        ['Undead advance', 'Every 5 min'],
        ['NPC max level', '20 · skill at 10'],
      ],
    }),
  },
  {
    id: Event.RealmRevival,
    title: 'Realm Revival',
    subtitle: 'Alliance ranking event',
    icon: 'swords',
    banner: {
      src: 'assets/img/events/realm-revival/banner.webp',
      width: 1672,
      height: 941,
      card: 'assets/img/events/realm-revival/card.webp',
      og: {
        src: 'assets/img/events/realm-revival/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: [
        ['1–2 days', 'Earl', 'Barons'],
        ['2 days', 'Duke', 'Viscounts'],
      ],
      type: 'Alliance',
      scope: ['Server', 'Cross-Server'],
      energy: ['Dice', 'Max 32 · +4 / 30 min'],
      key: [['MVP', 'Chosen by vote']],
    }),
  },
  {
    id: Event.SpiceRoad,
    title: 'Spice Road',
    subtitle: 'Trade & raid ranking event',
    icon: 'coins',
    banner: {
      src: 'assets/img/events/spice-road/banner.webp',
      width: 1672,
      height: 941,
      card: 'assets/img/events/spice-road/card.webp',
      og: {
        src: 'assets/img/events/spice-road/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: { Duke: '3 days' },
      type: 'Individual',
      energy: ['Transport Funds', 'Max 800 · +100 / 30 min'],
      key: [['Giant Carriage', '1 hour with your alliance']],
    }),
  },
  {
    id: Event.MasqueradeBall,
    title: 'Masquerade Ball',
    subtitle: 'Mask duel ranking event',
    icon: 'mask',
    banner: {
      src: 'assets/img/events/masquerade-ball/banner.webp',
      width: 1672,
      height: 941,
      card: 'assets/img/events/masquerade-ball/card.webp',
      og: {
        src: 'assets/img/events/masquerade-ball/og.jpg',
        width: 1200,
        height: 630,
      },
    },
    facts: eventFacts({
      duration: { Earl: '1–2 days', Duke: '2 days', King: '2 days' },
      type: 'Individual',
      scope: ['Server', 'Cross-Server'],
      energy: ['Chances', 'Max 16 · +2 / 30 min'],
      key: [
        ['Win', '100 + up to 27 bonus'],
        ['New mask', 'Every 2 battles'],
      ],
    }),
  },
  ...Object.values(forStandardEvents((info) => info.nav)),
];

/**
 * Sidebar, title and search data for every event, hidden ones included, sorted by title. Standard
 * events bring theirs from `standard-event/<event-id>/`.
 *
 * - `facts` repeat figures from each event's Basic Information tab; keep them in sync.
 *   `eventFacts()` puts them in the same order everywhere.
 * - `reviewed` is the date the guide was last checked against the game.
 * - `banner`: artwork lives in `assets/img/events/<event-id>/`: `banner.webp`
 *   (full size, title plaque), `card.webp` (640 px, home page cards) and `og.jpg`
 *   (1200×630, link previews). Generator prompts: `docs/event-banner-prompts.md`.
 */
export const ALL_EVENTS_NAV = [...EVENTS].sort((a, b) =>
  a.title.localeCompare(b.title, 'en')
);

/** The events the site lists and searches. */
export const EVENTS_NAV = ALL_EVENTS_NAV.filter(
  (event) => !isHiddenEvent(event.id)
);
