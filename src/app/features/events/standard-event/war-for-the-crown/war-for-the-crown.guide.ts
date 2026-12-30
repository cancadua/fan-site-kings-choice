import { defineShortGuide } from '../event-guide.schema';

export const warForTheCrownGuide = defineShortGuide('War for the Crown', {
  intro:
    'Train troops with your knights as instructors, then march on other alliances and castles to earn Battle Merits.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'Troops come in different types, and you decide what to train.',
        'In the server round the Rebel Battlefield is open from the start, and you can send soldiers there at any time. In the Cross-Server round you must unlock it first.',
        'A pet with the Royal War [[bloodline|bloodline]] gives 3, 6 or 9 Troops once a day. It needs Intelligence and Friendliness.',
        'You are full again 4 hours after you use the last Troops.',
      ],
    },
  ],
  tips: [
    {
      heading: "Don't bet on one breach",
      text: 'Breaking into a castle brings fewer plunder points since March 2026. Plan for steady fights, not for a single big raid.',
    },
    {
      heading: 'Compare both paths',
      text: 'The same update made the Path of the Lone King buff stronger. Read its current value before you agree to a Union.',
    },
    {
      heading: 'Swap skills between fights',
      text: 'Press and hold a skill to equip, exchange or remove it. With such a quick change you can use one set to attack and another to help an allied castle.',
    },
    {
      heading: 'Prepare a second Vanguard',
      text: 'The Vanguard can hand over the role, and it can also pass on automatically. Decide who comes next before the first march.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so point values are missing until we see them in the game. Length and energy are confirmed by an active player.",
});
