import { defineGuide } from '../event-guide.schema';

export const warForTheCrownGuide = defineGuide('War for the Crown', {
  intro:
    'Train troops with your knights as instructors, then march on other alliances and castles to earn Battle Merits.',
  rules: [
    {
      heading: 'Castle and battlefields',
      points: [
        'You have one castle, but a separate battlefield against every opponent.',
        'A wall protects the castle. When it falls, enemies attack the castle directly.',
        'Rebels drop stones that upgrade the wall.',
        'In the server round the Rebel Battlefield is open from the start. In the Cross-Server round you must unlock it first.',
      ],
    },
    {
      heading: 'Troops',
      points: [
        'A better training rating means stronger soldiers and more event points.',
        'You choose knights as instructors. Their talents decide the bonus.',
        'You are full again 4 hours after you use the last Troops.',
        'A pet with the Royal War [[bloodline|bloodline]] gives 3, 6 or 9 Troops once a day. It needs Intelligence and Friendliness.',
      ],
      table: {
        label: 'What each type is for',
        columns: ['Type', 'Best at'],
        rows: [
          ['Lancers', 'Siege'],
          ['Cavalry', 'Fast attack'],
          ['Archers', 'Defense'],
        ],
      },
    },
    {
      heading: 'Merits and allies',
      points: [
        'Battle Merits come from castles, walls and defeated soldiers. They count for the points of your whole side.',
        'A Union is an agreement between castles. They do not attack each other and can send help.',
        'Fallen soldiers sometimes leave a [[soul-of-glory|Soul of Glory]], which makes your troops stronger or hurts the enemy in an area.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Quality before numbers',
      text: 'Train for a better rating, not only for more soldiers. You win twice: in the fight and in event points.',
    },
    {
      heading: 'Match the type to the job',
      text: 'Lancers for a wall, Cavalry for a weak castle you want quickly, Archers where you only have to hold.',
    },
    {
      heading: 'Attack together',
      text: 'Use the map to find weak castles and agree on one target. A shared attack brings more merits to everyone.',
    },
    {
      heading: 'Keep Souls of Glory for big fights',
      text: 'They work on an area, so wait until many soldiers stand in it.',
    },
    {
      heading: "Don't bet on one breach",
      text: 'Breaking into a castle brings fewer plunder points since March 2026. Plan for steady fights, not for a single big raid.',
    },
    {
      heading: 'Read the Lone King buff first',
      text: 'The same update made the buff called Path of the Lone King stronger. We have not confirmed when it works, so read it in the game before you agree to a Union.',
    },
    {
      heading: 'Swap skills between fights',
      text: 'Press and hold a skill to equip, exchange or remove it. With such a quick change you can use one set to attack and another to help an allied castle.',
    },
    {
      heading: 'Prepare a second Vanguard',
      text: 'The Vanguard is the lord who marks a territory with a bugle. He can hand over the role, and it passes on by itself when he does not mark for some time. Decide who comes next before the first march.',
    },
  ],
  source:
    "Put together from a player video guide (Aeneas Calyx, January 2026) and the game's update notes up to December 2026. Length and energy are confirmed by an active player. Point values are still missing.",
});
