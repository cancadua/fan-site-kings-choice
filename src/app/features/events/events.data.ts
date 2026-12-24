import { Event } from '../../core/enums/events';
import { NavHubItem } from '../../shared/nav-hub/nav-hub.schema';
import { forStandardEvents } from './standard-event/standard-infos';

const EVENTS: NavHubItem<Event>[] = [
  {
    id: Event.UnchartedWaters,
    reviewed: '2026-11-15',
    title: 'Uncharted Waters',
    subtitle: 'Trade & plunder event',
    icon: 'compass',
    tags: ['Cross-Server'],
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
    facts: [
      { icon: 'globe', label: 'Format', value: 'Alliance · Cross-Server' },
      { icon: 'shield', label: 'Entry', value: 'Alliance with vouchers' },
      { icon: 'map', label: 'Planner', value: 'Interactive cities map' },
      { icon: 'zap', label: 'Moves', value: 'Max 10 · +1 / 30 min' },
    ],
  },
  {
    id: Event.ReapWhatYouSow,
    reviewed: '2026-10-10',
    title: 'Reap What You Sow',
    subtitle: 'Flora & fauna event',
    icon: 'sprout',
    tags: ['Server', 'Cross-Server'],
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
    facts: [
      {
        icon: 'globe',
        label: 'Format',
        value: 'Alliance · Server / Cross-Server',
      },
      { icon: 'zap', label: 'Stamina', value: 'Max 28 · +4 / 30 min' },
      { icon: 'layers', label: 'Crop rarities', value: '8 tiers' },
    ],
  },
  {
    id: Event.StruggleForSupremacy,
    reviewed: '2026-10-31',
    title: 'Struggle for Supremacy',
    subtitle: 'Alliance season event',
    icon: 'crown',
    tags: ['Cross-Server'],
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
    facts: [
      { icon: 'hourglass', label: 'Duration', value: '4 weeks' },
      { icon: 'globe', label: 'Format', value: 'Alliance · Cross-Server' },
      { icon: 'users', label: 'Eligibility', value: 'Top 110 by power' },
    ],
  },
  {
    id: Event.SchoolOfAthens,
    reviewed: '2026-10-31',
    title: 'School of Athens',
    subtitle: '3-player team event',
    icon: 'book',
    tags: ['Server', 'Cross-Server'],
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
    facts: [
      {
        icon: 'globe',
        label: 'Format',
        value: '3-player team + Individual · Server / Cross-Server',
      },
      { icon: 'users', label: 'Team', value: '3 players' },
      { icon: 'layers', label: 'Floors', value: '3 · PvP on the top' },
      { icon: 'zap', label: 'Stamina', value: 'Max 40 · +1 / 6 min' },
    ],
  },
  {
    id: Event.SiegeOfTheUndead,
    reviewed: '2026-10-31',
    title: 'Siege of the Undead',
    subtitle: 'Alliance defense event',
    icon: 'skull',
    tags: ['Server', 'Cross-Server'],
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
    facts: [
      {
        icon: 'globe',
        label: 'Format',
        value: 'Alliance · Server / Cross-Server',
      },
      { icon: 'castle', label: 'Goal', value: 'Defend the gate' },
      { icon: 'zap', label: 'NPC cost', value: '100 energy (max 1680)' },
      { icon: 'clock', label: 'Undead advance', value: 'Every 5 min' },
      { icon: 'levelUp', label: 'NPC max level', value: '20 · skill at 10' },
    ],
  },
  {
    id: Event.RealmRevival,
    title: 'Realm Revival',
    subtitle: 'Alliance ranking event',
    icon: 'swords',
    tags: ['Server', 'Cross-Server'],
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
    facts: [
      { icon: 'zap', label: 'Dice', value: 'Max 32 · +4 / 30 min' },
      {
        icon: 'globe',
        label: 'Format',
        value: 'Alliance · Server / Cross-Server',
      },
      { icon: 'trophy', label: 'Titles', value: 'Alliance + voted MVP' },
    ],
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
    facts: [
      { icon: 'calendar', label: 'Duration', value: '3 days' },
      { icon: 'trophy', label: 'Ranking', value: 'Individual' },
      { icon: 'users', label: 'Alliance', value: 'Giant Carriage · 1 h' },
    ],
  },
  {
    id: Event.MasqueradeBall,
    title: 'Masquerade Ball',
    subtitle: 'Mask duel ranking event',
    icon: 'mask',
    tags: ['Server', 'Cross-Server'],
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
    facts: [
      { icon: 'calendar', label: 'Duration', value: '2 days · 12 hours each' },
      { icon: 'zap', label: 'Chances', value: 'Max 16 · +2 / 30 min' },
      { icon: 'mask', label: 'New mask', value: 'Every 2 battles' },
      { icon: 'trophy', label: 'Win', value: '100 + up to 27 bonus' },
    ],
  },
  ...Object.values(forStandardEvents((info) => info.nav)),
];

/**
 * Sidebar, title and search data for every event, sorted by title. Standard
 * events bring theirs from `standard-event/<event-id>/`.
 *
 * - `facts` repeat figures from each event's Basic Information tab; keep them in sync.
 * - `tags` list the variants an event runs in (Server, Cross-Server).
 * - `reviewed` is the date the guide was last checked against the game.
 * - `banner`: artwork lives in `assets/img/events/<event-id>/`: `banner.webp`
 *   (full size, title plaque), `card.webp` (640 px, home page cards) and `og.jpg`
 *   (1200×630, link previews). Generator prompts: `docs/event-banner-prompts.md`.
 */
export const EVENTS_NAV = [...EVENTS].sort((a, b) =>
  a.title.localeCompare(b.title, 'en')
);
