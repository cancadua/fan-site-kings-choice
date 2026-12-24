import { defineShortGuide } from '../event-guide.schema';

export const allianceChessboardGuide = defineShortGuide('Alliance Chessboard', {
  intro:
    'Alliances take and hold tiles on one shared map. Coordination decides more than any single knight.',
  rules: [
    {
      heading: 'What the map tells you',
      points: [
        'You can look around the map during the truce.',
        'Battle reports name the alliance that held the tile.',
        'Your own tiles have a different color.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Scout while nobody can attack',
      text: 'Use the truce to choose your first tiles and to see who your neighbors are.',
    },
    {
      heading: 'Mark what to leave alone',
      text: 'There is a mark for "do not attack". Agree on it for allies before the first fight, and clear old marks: both the leader and the deputy can do it.',
    },
    {
      heading: 'Find idle knights',
      text: "When you send knights, filter them by remaining mobility and waiting for orders. Every unused move is a tile you didn't contest.",
    },
    {
      heading: "Don't build only one star",
      text: 'A community strategy site lists this among the events that reward several useful knights, not only your best one. Raise your second line before it starts.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026 and a community strategy site. Tile points and timings are missing until we check them in the game.",
});
