import { defineGuide } from '../event-guide.schema';

export const allianceChessboardGuide = defineGuide('Alliance Chessboard', {
  intro:
    'Sixteen alliances from two servers fight for places on one shared map. Half of them drop out after each of the first two days of fighting, so points for holding places decide.',
  rules: [
    {
      heading: 'Four days, two cuts',
      points: [
        'Day 1 is for sign-ups. Every player signs up alone, and the 16 best alliances of the two servers get in.',
        'After the first day of fighting, the 8 alliances with the most points stay. After the next one, 4 play the last day.',
        'Fights last only part of each day, and the map stays as it is until the next one.',
        'The event is played for a Duke title for one player and Baron titles for a whole alliance.',
      ],
    },
    {
      heading: 'Where points come from',
      points: [
        'Every 15 minutes you are paid for each place you hold.',
        'You also get fixed points for every place you hold at the moment.',
        'From lowest to highest value: village, town, castle, palace.',
      ],
    },
    {
      heading: 'Knights and moves',
      points: [
        'A knight stores up to 2 moves.',
        'It gets 1 at the start of the day and 1 more at two later times.',
        'Restoring a knight with items costs the same for a weak and a strong one.',
      ],
    },
    {
      heading: 'Keep the path open',
      text: 'A knight without a direct path to your base is cut off. You cannot move it anywhere else until you open the path again, or call it back for one whole move.',
    },
  ],
  tips: [
    {
      heading: 'Use a move before the last refill',
      text: 'A knight gets 3 moves a day but stores only 2. If it has not moved before the second refill, it loses one, a third of its day.',
    },
    {
      heading: 'Guard the path, not only the front',
      text: 'Before a strong knight goes far, put someone on the narrow places behind it. Losing one of them can lock your best knight for hours.',
    },
    {
      heading: 'Cut off the knight you cannot beat',
      text: 'Do the same to the enemy: take the place that links a strong knight to its base. It stays stuck, or its owner pays a whole move.',
    },
    {
      heading: 'Spend items on your strongest knight',
      text: 'Total strength counts, but the item cost is the same for everyone. The same item gives you far more on one big knight than on a small one.',
    },
    {
      heading: 'Capture early, hold long',
      text: 'One hour of holding means 4 payouts. A village kept since the start of the day can bring more than a better place taken for a moment near the end.',
    },
    {
      heading: 'Take the ruins, or deny them',
      text: 'On the second day of fighting two ruins open, one in the north and one in the south. They strengthen every knight who guards a place for the alliance that holds them. Even one you cannot keep is worth taking away from an enemy.',
    },
    {
      heading: 'Play for the cut',
      text: 'You need the top half, not first place. Once the alliance is safely inside, stop risky attacks and protect the places that pay.',
    },
    {
      heading: 'Plan during the truce',
      points: [
        'The map is open before the fighting starts, so choose your first places and the paths to them.',
        'Agree on the "do not attack" marks. The leader and the deputy can clear old ones.',
        'Filter knights by remaining mobility to find those who still have a move.',
      ],
    },
  ],
  source:
    "Confirmed by an active player and the game's update notes (December 2026). The exact points for each place are still missing.",
});
