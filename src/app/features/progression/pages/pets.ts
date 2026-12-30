import { ProgressionSection } from '../progression.schema';

export const pets: ProgressionSection = {
  id: 'pets',
  title: 'Pets & Bloodlines',
  subtitle: 'Free energy in events, every day',
  icon: 'paw',
  seo: {
    title: "King's Choice Pets Guide: Bloodlines & Abilities",
    description:
      "King's Choice pet bloodlines: which two abilities each event needs, what Pure, Royal and Legendary give and how to choose the pets worth training.",
  },
  blocks: [
    {
      heading: 'What a bloodline does',
      text: 'Every pet has one bloodline, tied to one event or one daily activity. It works when two of its five abilities are high enough.',
      points: [
        'Both abilities must reach the number. The weaker one decides.',
        'Bonus points count too: 85 Intelligence with +19 is 104, enough for Legendary.',
        'In most events you get the bonus once a day, when you enter. So look in on every day, even if you do not play.',
      ],
      table: {
        label: 'Ability needed for each bloodline level',
        columns: ['Bloodline', 'Both abilities', 'Bonus'],
        rows: [
          ['Pure', '60', '1×'],
          ['Royal', '75', '2×'],
          ['Legendary', '90', '3×'],
        ],
      },
    },
    {
      heading: 'Which abilities you need',
      text: 'Three of these events need the same two: Intelligence and Friendliness.',
      table: {
        label: 'The two abilities of each bloodline',
        columns: ['Event', 'Abilities'],
        rows: [
          ['War for the Crown', 'Intelligence, Friendliness'],
          ['War of the Lions', 'Intelligence, Friendliness'],
          ['Dragon Island Treasure Hunt', 'Intelligence, Friendliness'],
          ['Mysterious Desert', 'Obedience, Friendliness'],
          ['Spice Road', 'Physique, Obedience'],
          ['Twilight Castle', 'Liveliness, Obedience'],
          ['Throne of the Wolves', 'Physique, Liveliness'],
        ],
      },
      note: 'On the pet, War for the Crown has the name Royal War.',
    },
    {
      heading: 'What you get',
      points: [
        'War for the Crown: Troops. War of the Lions: War Bugles for the Fortress War. Mysterious Desert and Dragon Island Treasure Hunt: Stamina.',
        'Spice Road: Transport Funds. Throne of the Wolves: Drumsticks. Twilight Castle: more power for the knights you send.',
      ],
      table: {
        label: 'Bonus by bloodline level',
        columns: ['Event', 'Pure', 'Royal', 'Legend.'],
        rows: [
          ['War for the Crown', '3', '6', '9'],
          ['War of the Lions', '2', '4', '6'],
          ['Dragon Island', '4', '8', '12'],
          ['Mysterious Desert', '5', '10', '15'],
          ['Spice Road', '100', '200', '300'],
          ['Throne of the Wolves', '8', '16', '24'],
          ['Twilight Castle', '5%', '10%', '15%'],
        ],
      },
    },
    {
      heading: 'How much it is worth',
      points: [
        'In War for the Crown, Mysterious Desert and Throne of the Wolves a Pure pet gives as much as one normal energy refill, and a Legendary one as three. That is an hour and a half of waiting, on every day of the event.',
        'The step from Royal to Legendary gives as much as the first step to Pure.',
        'You need only the two abilities of the bloodline. Points in the other three help in events that use pets directly, such as Pet Farm.',
      ],
    },
    {
      heading: 'Which pet to train first',
      points: [
        'Start with an event you play for rank. There a few more attacks can change your place.',
        'Bloodlines for daily activities work all year, not only during an event.',
        'Finish one pet to Legendary before you start the next one. Two Pure pets for one event do not help.',
        'Pet your animals every day. We had 6 petting chances, and the highest pet level is 50.',
      ],
    },
    {
      heading: 'Where a bloodline exists',
      points: [
        'Outside events: Negotiation, Knights Parade, War of Conquest, Ballroom, Dragon Bounty and Dragon Island.',
        'Events with a guide here: Uncharted Waters, War of the Lions (one for each part), War for the Crown, Mysterious Desert, Realm Revival, Siege of the Undead, Snow Mountain Exploration, Royal Mine, Spice Road, School of Athens, Scarlet Beauty, Dragon Master, Masquerade Ball, Reap What You Sow, Throne of the Wolves, Shadow of the Warren, Dragon Island Treasure Hunt and Pet Farm.',
        "Also: Pet Race, Twilight Castle, Mystery Murder, Nibelungen Treasure and Texas Hold 'em.",
        'Battle of Ruins, Alliance Chessboard, Magic Tower and City of Serenades are not on the list.',
      ],
    },
    {
      heading: 'About these numbers',
      text: 'Abilities, bonuses and the list of bloodlines were read in the game in December 2026. Dragon Island Treasure Hunt comes from the community wiki. How breeding passes a bloodline on is still missing.',
    },
  ],
};
