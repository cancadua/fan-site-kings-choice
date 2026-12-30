import { defineGuide } from '../event-guide.schema';

export const warOfTheLionsGuide = defineGuide('War of the Lions', {
  intro:
    "Servers besiege each other's fortresses. Day 1 toughens your walls and picks your server's 100 fighters. The next 3 days are all about damage.",
  rules: [
    {
      heading: 'Day 1: Supply Reserves',
      points: [
        'Stamina caps at 40 and grows by 5 every 30 minutes, so an empty bar takes 4 hours to fill.',
        'Food, Lumber and Rock raise the Fortress Level. Each of its 10 levels blocks 2% of the damage in the war.',
        "Silver, Grain and Soldiers count only for the servers' donation ranking, worth another 10% for 1st place and 2% for 5th.",
      ],
      note: 'Unsure about the top 100? Your overall rank divided by the number of servers is a rough guide.',
    },
    {
      heading: 'Days 2–4: Fortress War',
      points: [
        'Each day needs one attacker and one defender, and nobody serves twice. Plan for six knights.',
        "One [[war-bugle|War Bugle]] is one attack. It deals the attacker's total attributes, and that damage is your score.",
        'Defenders have three times their attributes as HP but bring you no points.',
        'A pet with this [[bloodline|bloodline]] gives 2, 4 or 6 extra bugles once a day. It needs Intelligence and Friendliness.',
      ],
    },
    {
      heading: 'What changes the value of a hit',
      points: [
        'The [[rally-horn|Rally Horn]] target: +15% points.',
        'A fortress that has already fallen once that day: −10%. After a second fall: −40%.',
        'A defender you finish off pays only for the HP he had left.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Lock in six knights before the war',
      points: [
        'Sort by total attributes: the best three attack, the next three defend.',
        'Give your strongest attacker the day you can play most. He makes every bugle of that day worth more.',
      ],
    },
    {
      heading: 'Wait for gold chests',
      text: 'For each second of opening, gold gives about 8 Supply Points, silver 5 and wooden 3. Have your best knight in place when chests are due, because a defeat hands yours to the winner.',
    },
    {
      heading: 'Choose one quiet spot and stay',
      text: 'Moving costs 3 stamina, the same as 3 explorations. Compare player counts first: places lower on the map tend to be emptier.',
    },
    {
      heading: 'Lose on purpose at the end of day 1',
      text: 'Even a failed attack brings some supplies. In the last minutes, throw your weakest knights at someone you could never beat.',
    },
    {
      heading: 'Donate early and in parts',
      text: 'A single donation now has a limit, so a big stock takes several rounds. Once the supplies are gone, Silver, Grain and Soldiers can still move your server up the donation ranking.',
    },
    {
      heading: 'Settle the command before the war',
      points: [
        'Agree on a truce and shared targets with another server on day 1.',
        'Name a deputy for the [[vanguard|Vanguard]]: if no horn is placed in time, the game hands the role to someone else.',
        'Use Auto Mark for the horn while you are offline.',
      ],
    },
    {
      heading: 'Follow the horn, but not forever',
      points: [
        'After one fall, a horn target still beats a fresh fortress without a horn.',
        'After two falls it does not: the 40% loss outweighs the 15% bonus. Ask for a new target, or save bugles for the daily reset.',
      ],
    },
    {
      heading: 'Compare prices before you spend Gold',
      text: 'Basic Bugle Supplies come to 50 Gold per attack, Conqueror Legions to about 42. Legions spread over all enemy fortresses, so with a good horn target the two are about even.',
    },
  ],
  source:
    "Numbers come from a 2024 community guide and the game's update notes up to July 2026. We are still checking them in the game, so trust the event screen if it says otherwise.",
});
