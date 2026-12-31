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
        'Points from levels count too: 85 Intelligence with +19 is 104, enough for Legendary.',
        'The pet must be your companion. See the next part.',
        'In most events you get the bonus once a day, when you enter. Claim it by hand. So look in on every day, even if you do not play.',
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
      heading: 'Set the pet as a companion',
      text: 'A bloodline works only while the pet sits in a companion slot. A Legendary pet left in the garden gives nothing.',
      points: [
        'After you assign a pet, you can replace it only when the cooldown is over. Choose companions before the event starts, not on its first day.',
        'Two special slots are only for bloodlines that work all year: Negotiation, Knights Parade, War of Conquest, Ballroom, Dragon Bounty and Dragon Island. Put such pets there and keep the other slots for events.',
        'The pet in the first slot is the one shown next to your avatar.',
      ],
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
          ['Dragon Island Treasure Hunt', '4', '8', '12'],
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
      ],
    },
    {
      heading: 'Raising a pet',
      points: [
        'A pet starts at level 0. Petting and feeding give it EXP, and the highest level is 50.',
        'Every level adds 1 point to a random ability. The two abilities in bold are chosen more often. Check that they are the ones its bloodline needs.',
        'On one pet at level 50, 40 of the 49 extra points went to those two, about 20 to each. So a pet born with around 70 in both can reach Legendary.',
        'The best pets in the ranking have 532 to 536 points in total, about 107 in each ability.',
        'Look at the numbers at birth before you spend food. A pet with 40 in one of them will hardly get past Pure.',
        'One petting chance comes back every 8 hours. With room for 6, they are full after two days, so do not leave them longer.',
      ],
      figure: {
        src: 'pets-abilities.webp',
        width: 840,
        height: 442,
        alt: 'The abilities of a pet at level 50',
        marks: [
          { at: [16.5, 31], text: 'The medal shows the bloodline of the pet.' },
          { at: [4, 68], text: 'The two bold abilities grow more often.' },
          { at: [31, 68], text: 'Orange: the points it was born with.' },
          { at: [49, 68], text: 'Green: the points from levels.' },
        ],
      },
    },
    {
      heading: 'Breeding',
      text: 'Only grown pets can breed, so both must be at the highest level. Different species cannot breed with each other.',
      points: [
        'The bloodline comes from one of the parents at random. Two parents with the same one make it the safest choice.',
        'Only the abilities the parents were born with count, not the points from levels. Compare the first number, not the green one.',
        'There are two ways. Random breeding costs 5 Pet Collars. Inheritance costs 6, and the young pet takes the special abilities of a parent.',
        'The lord who gives the Pet Collar gets the young pet. The other one gets a Pet Collar, so you can take turns with a friend.',
        'Sometimes the special abilities of the young pet change. Check which ones are in bold.',
      ],
    },
    {
      heading: 'Slots, shop and release',
      points: [
        'A new pet appears in the Pet Shop every day. Look for a good pair of abilities, not for the breed you like.',
        'With all slots full you cannot get another pet. Make room before you breed. More slots cost Gold.',
        'A released pet never comes back.',
      ],
    },
    {
      heading: 'Where a bloodline exists',
      points: [
        'Outside events: Negotiation, Knights Parade, War of Conquest, Ballroom, Dragon Bounty and Dragon Island.',
        'Events with a guide here: Uncharted Waters, War of the Lions (one for each part), War for the Crown, Mysterious Desert, Realm Revival, Siege of the Undead, Snow Mountain Exploration, Royal Mine, Spice Road, School of Athens, Scarlet Beauty, Dragon Master, Masquerade Ball, Reap What You Sow, Throne of the Wolves, Shadow of the Warren, Dragon Island Treasure Hunt, Mystery Murder and Pet Farm.',
        "Also: Pet Race, Twilight Castle, Nibelungen Treasure and Texas Hold 'em.",
        'Battle of Ruins, Alliance Chessboard, Magic Tower and City of Serenades are not on the list.',
      ],
    },
    {
      heading: 'About these numbers',
      text: 'Rules, abilities, bonuses and the list of bloodlines were read in the game in December 2026. Dragon Island Treasure Hunt comes from the community wiki, the two special slots and the two ways of breeding from the update notes.',
    },
  ],
};
