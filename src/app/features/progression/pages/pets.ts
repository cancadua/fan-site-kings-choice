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
        columns: ['Bloodline', 'Both abilities'],
        rows: [
          ['Pure', '60'],
          ['Royal', '75'],
          ['Legendary', '90'],
        ],
      },
    },
    {
      heading: 'Which abilities events need',
      text: 'Events that need the same two abilities stand together.',
      table: {
        label: 'The two abilities of each bloodline',
        columns: ['Event', 'Abilities'],
        rows: [
          ['War for the Crown', 'Intelligence, Friendliness'],
          ['War of the Lions', 'Intelligence, Friendliness'],
          ['Dragon Island Treasure Hunt', 'Intelligence, Friendliness'],
          ['Mysterious Desert', 'Obedience, Friendliness'],
          ['Siege of the Undead', 'Obedience, Friendliness'],
          ['Throne of the Wolves', 'Physique, Liveliness'],
          ['Uncharted Waters', 'Physique, Liveliness'],
          ['Spice Road', 'Physique, Obedience'],
          ['Twilight Castle', 'Liveliness, Obedience'],
          ['Royal Mine', 'Liveliness, Friendliness'],
          ['School of Athens', 'Intelligence, Obedience'],
          ['Masquerade Ball', 'Intelligence, Liveliness'],
        ],
      },
      note: 'On the pet, War for the Crown has the name Royal War.',
    },
    {
      heading: 'What you get in events',
      points: [
        'Stamina in Dragon Island Treasure Hunt, Mysterious Desert, Royal Mine and School of Athens. Energy in Siege of the Undead.',
        'Troops in War for the Crown, War Bugles in the Fortress War of War of the Lions, Drumsticks in Throne of the Wolves, Supply Barrels in Uncharted Waters.',
        'Dance battle chances in Masquerade Ball, Transport Funds in Spice Road and more power for the knights you send in Twilight Castle.',
      ],
      table: {
        label: 'Bonus by bloodline level',
        columns: ['Event', 'Pure', 'Royal', 'Legend.'],
        rows: [
          ['War for the Crown', '3', '6', '9'],
          ['War of the Lions', '2', '4', '6'],
          ['Dragon Treasure Hunt', '4', '8', '12'],
          ['Mysterious Desert', '5', '10', '15'],
          ['Siege of the Undead', '300', '500', '700'],
          ['Throne of the Wolves', '8', '16', '24'],
          ['Uncharted Waters', '2', '3', '4'],
          ['Spice Road', '100', '200', '300'],
          ['Twilight Castle', '5%', '10%', '15%'],
          ['Royal Mine', '5', '10', '15'],
          ['School of Athens', '5', '10', '15'],
          ['Masquerade Ball', '2', '4', '6'],
        ],
      },
    },
    {
      heading: 'Bloodlines outside events',
      text: 'These help all year, not only during an event.',
      points: [
        'Negotiation: 4, 8 or 12% more yield when you hold a negotiation.',
        'Knights Parade: 35, 60 or 100 more prestige.',
        'Ballroom: 3, 6 or 10% more Power Points when you choose a ball strategy.',
        'Dragon Bounty: 10, 20 or 30% of spillover damage in alliance dungeons counts as normal damage.',
        'Dragon Island: you collect resources 10, 20 or 30% faster.',
      ],
      table: {
        label: 'The two abilities of bloodlines outside events',
        columns: ['Activity', 'Abilities'],
        rows: [
          ['Negotiation', 'Physique, Obedience'],
          ['Knights Parade', 'Intelligence, Friendliness'],
          ['Ballroom', 'Intelligence, Obedience'],
          ['Dragon Bounty', 'Physique, Friendliness'],
          ['Dragon Island', 'Liveliness, Friendliness'],
        ],
      },
      note: 'War of Conquest has a bloodline too, but we have not seen it yet.',
    },
    {
      heading: 'How much it is worth',
      points: [
        'In most events a Legendary pet saves an hour and a half of waiting for energy, on every day of the event. A Pure one saves half an hour.',
        'In most events Legendary gives three times as much as Pure, so the last step is worth the training.',
        'Uncharted Waters and Siege of the Undead are different: Pure already gives about half of the Legendary bonus. A weaker pet is enough there for a start.',
        'In Siege of the Undead 700 energy means 7 more NPCs a day.',
        'You need only the two abilities of the bloodline. Points in the other three help in events that use pets directly, such as Pet Farm.',
      ],
    },
    {
      heading: 'Which pet to train first',
      points: [
        'Start with an event you play for rank. There a few more attacks can change your place.',
        'For steady growth take Negotiation or Knights Parade: you use them every week of the year.',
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
