import { defineGuide } from '../event-guide.schema';

export const royalMineGuide = defineGuide('Royal Mine', {
  intro:
    'Move over the map, dig for iron ore and attack other lords for theirs. The lord with the most ore wins.',
  rules: [
    {
      heading: 'Moving and exploring',
      points: [
        'A move to the next tile or one exploration costs 1 Stamina, in the mist 2. An empty bar is full after 4 hours.',
        'An exploration gives ore, a chest with an [[emblem|emblem]] or a meeting with another lord.',
        'After more than five attacks on one tile, a lord is moved to a random one.',
        'A pet with this [[bloodline|bloodline]] gives 5, 10 or 15 Stamina once a day. It needs Liveliness and Friendliness.',
      ],
      table: {
        label: 'What each tile gives',
        columns: ['Tile', 'Ore', 'Emblems'],
        rows: [
          ['Plain', 'A little', 'A few'],
          ['City', 'A little', 'Most'],
          ['Forest', 'Yes', 'No'],
          ['Mine', 'Most', 'No'],
        ],
      },
    },
    {
      heading: 'Fights',
      points: [
        'They work like in the arena, but the only bonuses come from your emblems.',
        'Every knight attacks once for free. After that he needs a Battle Order.',
        'The loser loses less than the winner gets. In one fight it was 31 and 62 ore.',
        'Quick Mode is switched off only during the last hour of the final day.',
      ],
    },
    {
      heading: 'Mist',
      points: [
        'It covers more of the map in four steps and pushes everyone to the middle.',
        'In 2023 it came 4, 8 and 11 hours after the start and once more an hour before the end. The timer in the event shows the current times.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Emblems first',
      text: 'Go to a city at the start and collect emblems before you look for fights. They raise attack and HP in every later battle.',
    },
    {
      heading: 'Use every knight',
      text: 'The first attack of each knight is free. Send the weakest one that can still win and keep the strong ones.',
    },
    {
      heading: 'Look before you challenge',
      text: 'After you meet a lord, open Ally Intelligence and tap the name to see the State Power. Then choose the knight.',
    },
    {
      heading: 'Farm the edge of the map',
      text: 'Inactive lords stay there. Few knights and little ore late in the round are a good sign for your weaker knights.',
    },
    {
      heading: 'Save the best for the last mist',
      text: 'Then the strongest players stand close together, and weaker knights will not win there.',
    },
    {
      heading: 'Do not move without a reason',
      text: 'Moves cost as much as exploring. Move to leave the mist, to escape someone who hunts you or to reach emblems.',
    },
    {
      heading: 'Do not rest in the middle',
      text: 'Inner tiles have better loot and stronger neighbors. Before you leave the game, go somewhere quieter that the mist will not reach soon.',
    },
    {
      heading: 'Trade practice battles',
      text: 'Lords from one server can fight practice battles. The attacker earns points as usual and the defender loses none. Agree with friends on your server and attack each other.',
    },
  ],
  source:
    "Put together from two player video guides (The Queen's Choice, October 2022, and Pulsar, May 2023) and the game's update notes. The videos are old, so trust the event screen if it says otherwise. Length and energy are confirmed by an active player.",
});
