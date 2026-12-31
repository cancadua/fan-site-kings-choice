import { defineGuide } from '../event-guide.schema';

export const mysteryMurderGuide = defineGuide('Mystery Murder', {
  intro:
    'Uncover tiles page by page, find two keys and open the door in the middle. Only finished pages bring points, so the goal is to spend few [[clues|Clues]] on each.',
  rules: [
    {
      heading: 'Uncovering a page',
      points: [
        'The number on a tile is the number of Clues it needs.',
        'When you open a tile, all tiles around it, also diagonally, need 1 Clue less.',
        'Tiles that open this way do not lower their own neighbors.',
        'Picking up what lies on an open tile is free. HP, Attack, Defense and funds stay with you on the next pages.',
      ],
    },
    {
      heading: 'Points',
      text: 'You get them when you leave a page. The first 20 pages together give 2,740.',
      table: {
        label: 'Event points for one page',
        columns: ['Page', 'Case', 'Points'],
        rows: [
          ['17', '2-7', '176'],
          ['18', '2-8', '182'],
          ['19', '2-9', '188'],
          ['20, boss', '2-10', '194'],
          ['21', '3-1', '200'],
          ['22', '3-2', '208'],
          ['23', '3-3', '216'],
        ],
      },
      note: 'Up to page 21 every page gives 6 more than the one before. After that the step was 8.',
    },
    {
      heading: 'Fights',
      points: [
        'One hit takes your Attack minus the Defense of the criminal. You always hit first.',
        'He hits back after every hit except the last one, with his Attack minus your Defense.',
        'Lost HP does not come back on the next page.',
        'If you lose, you fall back to the last starting point, and there is one every 10 pages. Page 20 is only a boss fight, probably like every 10th page.',
      ],
    },
    {
      heading: 'Funds and store',
      points: [
        'A coin tile gives 5 [[investigation-funds|Investigation Funds]]. A criminal on page 22 gave 28.',
        'In the Detective Store an HP, Attack or Defense Buff costs 26. One HP Buff gave 8,170 HP on page 22, while a heart tile gives 1,500.',
        'The store is a tile on some pages. One refresh costs 100 Gold.',
        'For Gold you can buy 12 Clues for 100, five times.',
      ],
    },
    {
      heading: 'Items for a fight',
      text: 'The last column shows how much HP the boss of page 20 takes from a player with 2,750 Attack and 1,325 Defense. Without items it is 7,782.',
      table: {
        label: 'HP lost against the boss of page 20',
        columns: ['Item', 'Effect', 'HP lost'],
        rows: [
          ['Battle Manual', 'Attack +140%', '1,297'],
          ['Anesthetic', 'Hit for 2x Attack', '2,594'],
          ['Self-defense M.', 'Defense +50%', '3,810'],
          ['Musket', '5 hits for 0.32x', '3,891'],
        ],
      },
      note: 'Calculated from the numbers in the game. The two manuals work for one fight.',
    },
  ],
  tips: [
    {
      heading: 'Open the 1s next to a key',
      text: 'Such a tile costs 1 Clue and takes 1 off the key and everything else around it. The best one touches both a key and other cheap tiles. We found routes of 4 to 8 Clues for pages 17 to 24.',
    },
    {
      heading: 'Count before you tap',
      text: 'Do not open a tile by its number. Go from the 1s inward: on page 24 two keys cost 6 Clues directly and only 4 in the best order.',
    },
    {
      heading: 'Two keys are enough',
      text: 'Some pages have a third one, held by a criminal. Compare all three and take the cheapest two. The criminal on page 24 cost only 1,398 HP.',
    },
    {
      heading: 'Share the route',
      text: 'A page with the same number is the same for every lord. Whoever is ahead can send a screenshot, and the alliance saves Clues.',
    },
    {
      heading: 'Look for the missing hit',
      text: 'Divide the HP of the criminal by your damage. With 25 more Attack, one tile, the boss of page 20 falls in 6 hits instead of 7, and that saves 1,297 HP.',
    },
    {
      heading: 'Buy HP with the funds of criminals',
      text: 'One fight cost 3,978 HP and brought 28 funds. One HP Buff for 26 gives back 8,170. So fight before the store, not after it.',
    },
    {
      heading: 'Do not free a criminal by accident',
      text: 'When his tile opens, everything around him is locked until you win. Check if the next tile takes away his last layer, also if you have little HP.',
    },
    {
      heading: 'Go for the chest and masks at once or never',
      text: 'A chest disappears after about 8 Clues, whatever you open. A black mask pays for one attack on a lord nearby, worth 306 to 310 points if it works. That is more than a page.',
    },
  ],
  source:
    'Read in the game in December 2026 on pages 17 to 24 of a Cross-Server round. The way fights are counted was checked on three fights. Still missing: how fast Clues come back, what the chest gives and points after page 23.',
});
