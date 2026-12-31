import { defineGuide } from '../event-guide.schema';

export const battleOfRuinsGuide = defineGuide('Battle of Ruins', {
  intro:
    'Alliances fight for ruins on a shared map, and only the ruins you hold when the round ends count. Soldiers are your energy and your strength at once: the bigger troop wins.',
  rules: [
    {
      heading: 'Three rounds, three map levels',
      points: [
        'Day 1 is for sign-ups. The alliances with the highest State Power get in.',
        'Days 2–4 are three rounds of fighting, each 12 hours long. The Schedule in the game shows the start. Rewards come on day 5.',
        'Everyone starts on a level 1 map. Your place decides whether you move up, stay or drop before the next round.',
        'The event is played for a Duke title for one player and Viscount titles for a whole alliance.',
      ],
      table: {
        label: 'Places that move up, stay or drop on maps with 6 alliances',
        columns: ['After', 'Up', 'Stay', 'Down'],
        rows: [
          ['Round 1, level 1', '1–4', '5–6', '–'],
          ['Round 2, level 1', '1–2', '3–6', '–'],
          ['Round 2, level 2', '1–3', '4–5', '6'],
        ],
      },
      note: 'For maps with 6 alliances. When more than 15 servers play, a map has 12.',
    },
    {
      heading: 'Soldiers are your energy',
      points: [
        'You lead one troop. Its size and the size of your camp depend on the highest State Power you ever had.',
        'The troop starts each day full. Later you can refill it only at your Alliance Base.',
        'The camp gets soldiers back over time, faster with a higher lord level, but not during a ceasefire.',
        'After heavy losses your troop is weak for a while, and each time you must take more soldiers to march out again.',
      ],
      note: 'On the account we checked, the camp held two full troops, the smallest troop allowed was 10% of a full one, and a full troop took about 7 hours to recover.',
    },
    {
      heading: 'Fights and ruins',
      points: [
        'The side with fewer soldiers loses its whole troop and goes back to base. The winner loses only a part.',
        'Beat all guards to take a ruin. It goes to the alliance that beats the last one, and then the guards return.',
        'Enemy troops inside a ruin must be beaten before you can hit the guards.',
        'Ruins you hold at the end of the round give [[occupation-points|occupation points]]. Every 5 minutes they also pay [[battle-merits|Battle Merits]].',
      ],
      figure: {
        src: 'battle-of-ruins-ruin.webp',
        width: 840,
        height: 762,
        alt: 'A level 1 ruin selected on the map of Battle of Ruins',
        marks: [
          {
            at: [8, 4.5],
            text: 'Points for holding the ruin at the end of the round.',
          },
          { at: [10, 11], text: 'Battle Merits, paid every 5 minutes.' },
          { at: [38, 19], text: 'Guards still in the ruin.' },
          { at: [84, 9], text: 'Buff of this ruin. Tap the icon to read it.' },
          {
            at: [7, 84],
            text: 'Auto-attack, or Auto-defense on your own ruin.',
          },
          {
            at: [96, 95],
            text: 'March time. Here no road leads to the ruin yet.',
          },
        ],
      },
      table: {
        label: 'What a ruin gives, by its level',
        columns: ['Ruin', 'Guards', 'Points', 'Merits / 5 min'],
        rows: [
          ['Level 1', '120', '300', '14.2K'],
          ['Level 2', '200', '600', '28.4K'],
          ['Level 3', '350', '1,200', '56.9K'],
          ['Level 4', '500', '2,400', '213.3K'],
        ],
      },
      note: 'Read on a level 2 map. The level 4 ruin is the Forgotten Temple in the middle, and it opens 2 hours before the end of the round.',
    },
    {
      heading: 'Buffs',
      points: [
        'Some ruins, even of level 1, give a buff to the whole alliance. Tap a ruin to see it.',
        'Suppression works differently. In the last 3 hours of a round the top 3 contributors of each alliance have it: when they attack a player with 3 times fewer soldiers, the fight takes 1 second instead of 3.',
        'Players with the Transcendent Lord level have an extra buff in this event.',
      ],
      table: {
        label: 'Buffs from ruins',
        columns: ['Buff', 'Effect'],
        rows: [
          ['Numerous Soldiers', '+20% troop size'],
          ['High Morale', '+15% camp recovery'],
          ['Impregnable Defense', '+200 guards in ruins you take'],
          ['Swift Movement', '−20% march time'],
        ],
      },
    },
    {
      heading: 'What decides your place',
      points: [
        'When the round ends, alliances on one map are ranked by occupation points. Battle Merits break a tie. The place gives ranking points from the table below.',
        'In the last 3 hours of a round Alliance Bases can be attacked. If yours falls, you are out for the day and your points drop to zero. You can still play the next round.',
        'At the end there are three rankings, one for each map level. The map you play in the third round decides which one you are in.',
        'Inside that ranking, your ranking points from all three rounds count.',
      ],
      table: {
        label: 'Ranking points for each place, by map level',
        columns: ['Place', 'Level 1', 'Level 2', 'Level 3'],
        rows: [
          ['1st', '1,200', '1,800', '3,600'],
          ['2nd', '1,000', '1,500', '3,200'],
          ['3rd', '800', '1,200', '2,800'],
          ['4th', '600', '1,000', '2,400'],
          ['5th–6th', '400', '800', '2,000'],
        ],
      },
    },
  ],
  tips: [
    {
      heading: 'Moving up beats winning',
      points: [
        'Last place on a level 3 map gives 2,000 points, first place on level 2 only 1,800. A safe place that moves you up is worth more than a risky fight for first.',
        'Round 1 is the easiest way up, because 4 of 6 alliances go. A day later only 2 of 6 leave level 1.',
        'We saw fourth place move up with zero points, ahead of two others with zero. Without a base, the one who lost it later ranks higher.',
      ],
    },
    {
      heading: 'Save your strength for the last 3 hours',
      points: [
        'A ruin you take early and lose before the end gives no points, only Battle Merits. Keep soldier items and flags for the last hours.',
        'The temple opens 2 hours before the end and is worth as much as two level 3 ruins or eight level 1 ruins. Refill earlier and wait next to it.',
      ],
    },
    {
      heading: 'Let others do the hard work',
      points: [
        'Only the final hit takes a ruin, so let a rival wear the guards down and strike when few are left. A flag helps you get there in time.',
        'All guards then return on your side, and a ruin taken shortly before the end is very hard to win back.',
        'The winner of a fight also loses soldiers. When nobody can beat a big troop alone, send two players one right after the other.',
      ],
    },
    {
      heading: 'Never leave a troop idle',
      points: [
        'Turn on Auto-attack when you reach a ruin and Auto-defense after you take it. Without them a troop can stand there for hours and do nothing.',
        'Check both before you close the game.',
        'Turn on march lines in alliance colors to see an attack before it arrives.',
      ],
      figure: {
        src: 'battle-of-ruins-defense.webp',
        width: 840,
        height: 175,
        alt: 'The buttons under a ruin that your alliance holds',
        marks: [
          {
            at: [13, 32],
            text: 'On your own ruin the button says Auto-defense, on an enemy one Auto-attack.',
          },
          { at: [50, 79], text: 'How long the march takes.' },
        ],
      },
    },
    {
      heading: 'Do not waste extra soldiers',
      points: [
        'Items can fill the camp over its limit, but above the limit it stops recovering on its own. Refill your troop first, then use the items.',
        'Every camp upgrade gives soldiers to all members. Hand out Supplies Boxes together and finish the upgrade in the middle of a hard fight, not when all camps are full.',
        'Everyone gets one deluxe key for the boxes from alliance rewards at the start, so remember to use it.',
        'Prices players report: 40 gold for a flag, 100 gold for 400,000 soldiers. The Event Store also sells flags for event points, so look there first.',
      ],
    },
    {
      heading: 'Take the ruins with buffs first',
      points: [
        'A small ruin with a buff can help more than its points show. Look for them at the start of the day.',
        'Impregnable Defense adds guards when you take a ruin, so get it before the others. A level 1 ruin then has 320 guards instead of 120.',
        'In the last 3 hours let the players with Suppression clear enemy troops, while the rest fight the guards.',
      ],
    },
    {
      heading: 'Count the last minutes',
      points: [
        'One fight takes 3 seconds and every guard is a separate fight. Alone you need at least 6 minutes for a level 1 ruin and 25 for the temple.',
        'Several players can fight at once. Ten of them can clear the temple in about 3 minutes, so go as a group.',
        'The longest march we saw took almost 7 minutes, and no troop can leave for a ruin in the last minute.',
        'An Acceleration Flag halves the time that is left. On that march the first saves over 3 minutes, the fourth less than half a minute. Under 10 seconds flags do not work.',
      ],
    },
    {
      heading: 'Bring defenders home in time',
      points: [
        'Your Alliance Base is protected until 3 hours before the end of the round, so until then everyone can fight for ruins. The map shows a timer.',
        'Hold the two ruins next to your base before the protection ends. An enemy who has them can go straight for the base.',
        'Later leave some troops at home. Losing the base takes away all your points, even if you held the temple.',
        'If the base has to fall, hold as long as you can: the alliance that falls later ranks higher.',
      ],
    },
  ],
  source:
    'Based on the rules shown in the game and confirmed by an active player (December 2026). Prices, the starting key and the advice on nearby ruins come from other players, the Transcendent Lord buff from the update notes. Still missing: level 5 ruins, ruins on level 1 and 3 maps, and how many alliances move up on a map with 12.',
});
