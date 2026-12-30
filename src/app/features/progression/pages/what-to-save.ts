import { ProgressionSection } from '../progression.schema';

export const whatToSave: ProgressionSection = {
  id: 'what-to-save',
  title: 'What to Save',
  subtitle: 'Which items to keep, and for which event',
  icon: 'coins',
  seo: {
    title: "What to Save for Events in King's Choice",
    description:
      "Which King's Choice items to save and where to spend them: Intimacy and State Power rankings, event items, and what never to keep in your bag.",
  },
  blocks: [
    {
      heading: 'Save for rankings',
      text: 'These items make you stronger on any day. Used during a ranking, they also bring its rewards.',
      points: [
        'State Power counts everything that raises it: knights, mounts, their levels and talents, and much more. Silver in your treasury gives nothing until you level up with it.',
        'Silver also has a ranking of its own, but only as a mini event.',
        'Banquets have a full ranking event, played only inside your server.',
      ],
      table: {
        label: 'Items to save for ranking events',
        columns: ['Item', 'Ranking'],
        rows: [
          ['Talent edicts', 'State Power'],
          ['Leadership books', 'State Power'],
          ['Power potions', 'State Power'],
          ['Mount items', 'State Power'],
          ['Silver', 'State Power, Silver'],
          ['Intimacy gifts', 'Intimacy'],
          ['Charm gifts', 'Charm'],
          ['Soldiers', 'Soldier loss'],
        ],
      },
      note: 'Open the ranking before you use anything. Its rules show what gives points this time.',
    },
    {
      heading: 'Save for events',
      text: 'These items work only in their own event, or are worth the most there.',
      table: {
        label: 'Items to save for each event',
        columns: ['Item', 'Event'],
        rows: [
          ['Speedup items', 'Spice Road'],
          ['Giant Carriage chests', 'Spice Road'],
          ['Silver, Grain, Soldiers', 'War of the Lions, day 1'],
          ['Soldier items, flags', 'Battle of Ruins'],
          ['Ability and Trait Fruits', 'Pet Farm'],
          ['Energy items', 'Dragon Master'],
          ['Chance and refresh items', 'Masquerade Ball'],
          ["Explorer's Torches", 'Scarlet Beauty'],
          ['Climbing Sticks', 'Snow Mountain'],
          ['Gold, 40 per guard', 'Realm Revival raids'],
        ],
      },
      note: 'Cheap soldiers: a Conscription Draft in the Alliance Store gives 100,000 for 10 coins. You can buy 10 a day and keep them in your bag until the event.',
      links: [
        { label: 'Spice Road', route: '/events/spice-road' },
        { label: 'War of the Lions', route: '/events/war-of-the-lions' },
        { label: 'Battle of Ruins', route: '/events/battle-of-ruins' },
        { label: 'Dragon Master', route: '/events/dragon-master' },
        { label: 'All event guides', route: '/events' },
      ],
    },
    {
      heading: 'Do not save these',
      points: [
        'Anything that refills by itself: collections, affairs, arena attempts, University seats. A full limit is a loss.',
        'Everything in your first week. Use it to get through the Outpost and start saving after that.',
        'Event stamina above the limit. In most events an empty bar is full after 4 hours, so look in that often.',
        'Items for lovers and knights you do not use. Points alone are a poor reason to spend them there.',
        'More silver than your levels and the next Silver ranking need. Take the cheap points in Naval Expedition every day.',
      ],
    },
    {
      heading: 'How to spend a stock',
      points: [
        'Choose the reward first. Rewards come in groups of places, so moving up inside one group gives nothing.',
        'Use only as much as the first goal needs. Keep the rest until near the end of the round, when you can see who still climbs.',
        'If the top is out of reach, stop at the last reward you can get cheaply and keep the rest for next time.',
        'Collect at least 9 edicts of one attribute before you start: after 8 failures in a row the 9th always works.',
        'Give intimacy gifts to the lovers of your specialist knights. You score and make your best team stronger at once.',
      ],
      links: [
        {
          label: 'Edict mathematics',
          route: '/knight-development/edict-mathematics',
        },
      ],
    },
    {
      heading: 'Seasons need a bigger stock',
      points: [
        "Struggle for Supremacy and Emperor's Journey last four weeks and are made of other events. Start them with a full bag.",
        'In Struggle for Supremacy, ask your alliance leader which week to push and which to save.',
        "In Emperor's Journey, check the list of events when a phase opens and spend on the one you play best.",
      ],
      links: [
        {
          label: 'Struggle for Supremacy',
          route: '/events/struggle-for-supremacy',
        },
        { label: "Emperor's Journey", route: '/events/emperors-journey' },
      ],
    },
    {
      heading: 'About this list',
      text: 'Put together from our event guides and tips of other players. The State Power, Silver and Banquet rankings are confirmed by an active player (December 2026), the others have not been checked in the game yet.',
    },
  ],
};
