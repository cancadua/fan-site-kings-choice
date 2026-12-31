import { defineGuide } from '../event-guide.schema';

export const mysteryMurderGuide = defineGuide('Mystery Murder', {
  intro:
    'Uncover tiles page by page, find two keys and open the door in the middle. Only finished pages bring points, so the goal is to spend few [[clues|Clues]] on each.',
  rules: [
    {
      heading: 'Uncovering a page',
      points: [
        'The number on a tile is the number of Clues it needs. 12 Clues come back every 30 minutes, up to 100.',
        'When you open a tile, all tiles around it, also diagonally, need 1 Clue less.',
        'Tiles that open this way do not lower their own neighbors. The pages are drawn anew for every event, also between the server and the Cross-Server round.',
        'Picking up what lies on an open tile is free. HP, Attack, Defense and funds stay with you on the next pages.',
      ],
      figure: {
        src: 'mystery-murder-board.webp',
        width: 800,
        height: 800,
        alt: 'A page of 25 covered tiles with a door in the middle',
        marks: [
          { at: [5, 5], text: 'Clues this tile still needs.' },
          { at: [80, 57], text: 'Key. Find two.' },
          { at: [42, 42], text: 'Door to the next page.' },
          {
            at: [23, 59],
            text: 'Criminal. The small picture shows what he gives, here coins.',
          },
          {
            at: [42, 59],
            text: 'Attack. The blue armor in the second row is Defense.',
          },
          {
            at: [53, 20],
            text: 'Chest with a counter. It is gone when the counter runs out.',
          },
          {
            at: [66, 95],
            text: 'Clues you have left. The keys you found are on the other side.',
          },
        ],
      },
    },
    {
      heading: 'Points',
      text: 'You get them when you leave a page. Ten pages make one case, so Case 3-5 is page 25. These are the points of a Cross-Server round. A black mask pays for one attack on a lord nearby, worth 306 to 310 points if it works.',
      table: {
        label: 'Event points by page',
        columns: ['Page', 'Points', 'Total'],
        rows: [
          ['20, boss', '194', '2,740'],
          ['21', '200', '2,940'],
          ['25', '232', '3,820'],
          ['30, boss', '272', '5,100'],
          ['31', '280', '5,380'],
          ['35', '328', '6,620'],
          ['36', '340', '6,960'],
        ],
      },
      note: 'Each page gives more than the one before: 6 more up to page 21, 8 more up to page 31 and 12 more after that.',
    },
    {
      heading: 'Fights',
      points: [
        'One hit takes your Attack minus the Defense of the criminal. You always hit first, and he hits back the same way until he falls.',
        'Lost HP does not come back on the next page.',
        'If you lose a fight, you fall back to the start of the stage. A new stage starts every 10 pages, and pages 20 and 30 are only a boss fight.',
        'A man in a black hood has a counter. It drops by 1 with every Clue, and at the end he hits you once, even while he is covered.',
      ],
      figure: {
        src: 'mystery-murder-fight.webp',
        width: 770,
        height: 200,
        alt: 'The window before a fight with the numbers of a criminal',
        marks: [
          { at: [21, 20], text: 'HP you will lose if you fight now.' },
          { at: [8, 54], text: 'His Attack.' },
          { at: [52, 54], text: 'His Defense.' },
          { at: [8, 85], text: 'His HP.' },
        ],
        note: 'Tap a criminal to open it. Compare the first number with your HP before you press Battle.',
      },
    },
    {
      heading: 'Funds and store',
      points: [
        'A coin tile gives 5 or 6 [[investigation-funds|Investigation Funds]]. A criminal on page 22 gave 28.',
        'An HP, Attack or Defense Buff costs 26 to 29. One HP Buff gave 8,170 to 9,400 HP, while a heart tile gives 1,500 to 1,700.',
        'Battle Manual, Musket and Anesthetic cost 110 each. The store is a tile on some pages, and one refresh costs 100 Gold.',
        'For 100 Gold you get 12 Clues, five times. That is enough for one to three pages.',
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
      heading: 'One day, free Clues: only the keys',
      text: 'You will not get far enough for growing stronger to pay off. Take coins, hearts, Attack and Defense only when they open on the way. Put all funds into HP Buffs: one costs about 5 coin tiles and gives more than 5 hearts.',
    },
    {
      heading: 'Two days: let the pages decide',
      text: 'Look at what the way to two keys costs. In some events a page takes about 4 Clues, in others about 9. When pages are short, you get far, and growing stronger pays off. When they are long, go only for the keys.',
    },
    {
      heading: 'Playing to win: grow on the way',
      text: 'If you buy Clues and aim high, spend some on Attack, Defense, hearts and coins. Later pages give more points for a Clue, but the criminals there are stronger, and what you pick up stays with you.',
    },
    {
      heading: 'Open the 1s next to a key',
      text: 'A 1 costs one Clue and takes 1 off everything around it. The best one touches a key and other cheap tiles. On the pages we checked, the best order saved 1 or 2 Clues on average.',
    },
    {
      heading: 'Two keys are enough',
      text: 'Some pages have a third one, held by a criminal. Compare all three and take the cheapest two. Such a criminal can be weak: one cost only 1,398 HP.',
    },
    {
      heading: 'Share the route',
      text: 'Within one event, a page is the same for every lord. Whoever is ahead can send a screenshot, and the alliance saves Clues. Do not keep the routes: every event draws new pages.',
    },
    {
      heading: 'Do not free a criminal by accident',
      text: 'When his tile opens, everything around him is locked until you win. The one in a black hood starts at 5, so finish the page with 4 Clues or plan for one hit.',
    },
    {
      heading: 'Never start a fight you may lose',
      text: 'A lost fight throws you back to the start of the stage. Check the estimated loss first, above all before a boss. One Attack tile can save a whole round: on pages 20 and 30 it would have saved 1,297 and 1,589 HP.',
    },
  ],
  source:
    'Read in the game in December 2026 on pages 17 to 36 of a Cross-Server round, titles, rounds and the Clues refill confirmed by an active player. The way fights are counted was checked on four fights and one hit of the hooded man.',
});
