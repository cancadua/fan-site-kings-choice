import { defineShortGuide } from '../event-guide.schema';

export const clashOfChariotsGuide = defineShortGuide('Clash of Chariots', {
  intro:
    'Teams race against each other every day, and an inactive member holds the whole team back.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'The results show the mileage of each match.',
        'The daily start time changed in January 2026 and now matches Sunken Loot.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Replace inactive members',
      text: 'The leader can remove a teammate who still has 0 event points. Once they score a single point it is too late, so check on the first day.',
    },
    {
      heading: 'Compare mileage, not power',
      text: 'The summary shows the mileage of each match. Compare it after every change in the team to see what really helped.',
    },
    {
      heading: 'Look at the store',
      text: 'It has sold certificates for the Knights Parade, a strong source of Prestige. Buy those before common items.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026 and a 2024 player guide to the Knights Parade. Race rules and points are missing until we check them in the game.",
});
