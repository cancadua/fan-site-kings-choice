import { defineGuide } from '../event-guide.schema';

export const battleOfRuinsGuide = defineGuide('Battle of Ruins', {
  intro:
    'Alliances take ruins on a shared map and hold them for points. Soldiers are your energy and your strength at once: in every fight the bigger troop wins.',
  rules: [
    {
      heading: 'Three rounds, three map levels',
      points: [
        'Day 1 is for sign-ups. The alliances with the highest State Power get in.',
        'Days 2–4 are three rounds of fighting, each from 9:00 to 21:00. Rewards come on day 5.',
        'Everyone starts on a level 1 map. After round 2, on maps with 6 alliances, the top 2 move up from level 1 and the rest stay. From level 2 the top 3 move up, places 4 and 5 stay and the last one drops.',
        'The event is played for a Duke title for one player and Viscount titles for a whole alliance.',
      ],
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
        'Ruins you hold give [[occupation-points|occupation points]] and, from time to time, [[battle-merits|Battle Merits]]. Higher levels give more of both.',
      ],
      note: 'The level 4 Forgotten Temple in the middle of the map opens at 19:00. It has 500 guards and is worth 2,400 occupation points and 213.3K Battle Merits every 5 minutes.',
    },
    {
      heading: 'What decides your place',
      points: [
        'Each day alliances on one map are ranked by occupation points. Battle Merits break a tie. The place gives ranking points from the table below.',
        'If your Alliance Base falls, you are out for the day and your points drop to zero. You can still play the next round.',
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
      text: 'Last place on a level 3 map gives 2,000 points, first place on level 2 only 1,800. In round 2 third place on level 2 is enough to move up, so protect it instead of risking everything for first.',
    },
    {
      heading: 'Save soldiers for the temple',
      text: 'The Forgotten Temple opens two hours before the round ends, and its 2,400 points can turn the whole ranking around. Refill before 19:00 and have your troops waiting next to it.',
    },
    {
      heading: 'Go for the last guard',
      text: 'The work of others does not count, only the final hit. Let a rival wear the guards down and strike when few are left. Bring enough soldiers to beat the troops inside first.',
    },
    {
      heading: 'Attack a strong troop twice',
      text: 'The winner of a fight also loses soldiers. When nobody can beat a big troop alone, send two players one right after the other. The second meets a smaller enemy.',
    },
    {
      heading: 'Keep soldier items for an empty camp',
      text: 'Items can fill the camp over its limit, but above the limit it stops recovering on its own. Refill your troop first, then use the items.',
    },
    {
      heading: 'Time the camp upgrade',
      text: 'Every camp upgrade gives soldiers to all members. Hand out Supplies Boxes together and finish the upgrade in the middle of a hard fight, not when all camps are full.',
    },
    {
      heading: 'Use flags at the start of a march',
      text: 'An Acceleration Flag halves the time that is left. On a 48-second march the first saves 24 seconds, the second 12, the third 6. Under 10 seconds flags do not work.',
    },
    {
      heading: 'Guard the base until the end',
      points: [
        'The base is protected for part of the day. Attack with everyone until the timer on the map runs out, then leave some troops at home.',
        'If it has to fall, hold as long as you can: the alliance that falls later ranks higher.',
        'Turn on march lines in alliance colors to see an attack before it arrives.',
        'No troop can leave for a ruin in the last minute, so send the final marches earlier.',
      ],
    },
  ],
  source:
    'Based on the rules shown in the game and confirmed by an active player (December 2026). Still missing: points for the other ruin levels and how many alliances move up after round 1 or on a map with 12.',
});
