import { defineGuide } from '../event-guide.schema';

export const mysteriousDesertGuide = defineGuide('Mysterious Desert', {
  intro:
    'Your five knights cross the desert for Jewels and bosses, and your alliance fights others for the ancient ruins.',
  rules: [
    {
      heading: 'The desert',
      points: [
        'The map has four quarters with a ruin in the middle of each. The alliance that holds the ruin gets better rewards in the whole quarter.',
        'You must beat the first boss to open the full map.',
        'Every section has its own kind of Jewels and gains levels as you explore it.',
        'From section level 4 you can meet shining rats, which carry the best Jewels.',
      ],
    },
    {
      heading: 'Jewels and bosses',
      points: [
        'Five knights set your attack, HP and defense. The Jewels on your wheel raise them.',
        'A full set of Jewels gives a bonus when all of it is on the wheel. The Jewel handbook shows what you miss.',
        'Every boss you beat raises the level of the Jewels you find and the event points you get.',
        'A battle ends after 25 rounds. It was 20 before January 2026.',
      ],
    },
    {
      heading: 'Stamina and help',
      points: [
        'You are full again 4 hours after you use the last Stamina.',
        'Trying again after a lost fight costs Stamina every time.',
        'You can ask allies for help instead, but only while you stay on that tile.',
        'A pet with this [[bloodline|bloodline]] gives 5, 10 or 15 Stamina once a day. It needs Obedience and Friendliness.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Live in one quarter',
      text: 'Agree which ruin the alliance holds and explore only in that quarter, so every move gets the bonus. Take a place in the ruin yourself, even a low one.',
    },
    {
      heading: 'Attack bosses early',
      text: 'Look at the boss every few moves, and always after a new Jewel slot opens. Try when the chance is normal. If you wait for an easy win, you collect weak Jewels in the meantime.',
    },
    {
      heading: 'Finish one set at a time',
      text: 'Start with the set that is nearly complete and explore the section that has its Jewels.',
    },
    {
      heading: 'Leave your quarter only for a rat',
      text: 'A sparkle on the alliance map shows where one is. You find it within 30 Stamina and usually need 2 more to beat it. Then go back.',
    },
    {
      heading: 'Help instead of attacking',
      text: 'When you meet another player, helping brings clearly more points than a fight.',
    },
    {
      heading: 'Let the game throw away weak Jewels',
      text: 'Turn on the option as soon as it unlocks. The animation can be skipped after 20 moves.',
    },
    {
      heading: 'Change Jewels for each boss',
      text: 'One tap takes all Jewels off, so a new set costs seconds. If a boss keeps outlasting you, put on more damage: a team that only survives runs out of rounds.',
    },
    {
      heading: 'Fight big bosses before Journey Mode',
      text: 'During [[journey-mode|Journey Mode]], higher bosses stop giving event points.',
    },
  ],
  source:
    "Put together from a player video guide (The Queen's Choice, November 2025) and the game's update notes up to December 2026. Length and energy are confirmed by an active player. Point values are still missing.",
});
