import { ContentChecklist, ContentTable } from '../../shared/event-content';
import { NavHubItem } from '../../shared/nav-hub/nav-hub.schema';

/** One card of a page; the parts are shown in this order. */
export interface ProgressionBlock {
  heading: string;
  text?: string;
  points?: string[];
  table?: ContentTable;
  checklist?: ContentChecklist;
  /** Pages of this site to read next. */
  links?: { label: string; route: string }[];
  note?: string;
}

export interface ProgressionSection extends NavHubItem {
  /** Page title and description for search engines. */
  seo: { title: string; description: string };
  blocks: ProgressionBlock[];
}

export const PROGRESSION_PATH = '/progression';

/** One entry per page. The first one is /progression itself, the others /progression/:id. */
export const PROGRESSION_SECTIONS: ProgressionSection[] = [
  {
    id: 'goals',
    title: 'What to Aim For',
    subtitle: 'Why it pays to be strong, and what to do next',
    icon: 'flag',
    seo: {
      title: "King's Choice Progression Guide: What to Aim For",
      description:
        "What to aim for in King's Choice: State Power, Lord Level and titles, goals for today, this week and the first months, and the mistakes that cost most.",
    },
    blocks: [
      {
        heading: 'Why be strong',
        text: "King's Choice has no final level. You play for an advantage that keeps growing: every step up gives you tools to grow faster than the others.",
        points: [
          'State Power adds up the attributes of your knights and heirs. It is the main ranking, and in some alliance wars it also decides how big your troop is.',
          'Lord Level grows with prestige. It raises your daily limits, unlocks knights and makes your Negotiation tables worth more.',
          'Titles come from winning events. In Negotiation a better title wins the seat, even against a higher Lord Level.',
        ],
      },
      {
        heading: 'Goals by time',
        points: [
          'Today: let nothing that refills by itself go to waste.',
          'This week: choose one ranking event and save for it.',
          'First months: build four specialist knights, one for each attribute.',
          'After that: finish one set of aura knights before you start another.',
          'Long run: Superior Lord, high Negotiation decrees and titles won with saved items.',
        ],
        links: [
          { label: 'Daily and weekly plan', route: '/progression/daily-plan' },
          { label: 'Prestige and Lord Level', route: '/progression/prestige' },
          { label: 'What to save', route: '/progression/what-to-save' },
          {
            label: 'Specialist knights',
            route: '/knight-development/golden-rule',
          },
          { label: 'All event guides', route: '/events' },
        ],
      },
      {
        heading: 'Mistakes that cost most',
        points: [
          'Raising every knight a little. Level and talents multiply each other, so four strong knights beat a wide roster.',
          'Using saved items on an ordinary day. In a ranking event the same item gives power and a reward.',
          'Merging equipment without a plan. Three pieces make one better piece, so a wrong merge can cost weeks. Plan two ranks ahead.',
          'Staying in a quiet alliance. You lose the store, good Negotiation tables, partners for your heirs and a second way to a title.',
        ],
      },
    ],
  },
  {
    id: 'prestige',
    title: 'Prestige & Lord Level',
    subtitle: 'Thresholds, limits and the fastest sources',
    icon: 'crown',
    seo: {
      title: "King's Choice Prestige & Lord Level Guide",
      description:
        "King's Choice Lord Level guide: prestige needed for every level, what each rank unlocks, Negotiation points per minute and the best daily sources of prestige.",
    },
    blocks: [
      {
        heading: 'Prestige up to Common Lord',
        text: 'Only prestige raises your Lord Level. The first ranks go by quickly.',
        table: {
          label: 'Prestige needed for New, Rising and Common Lord',
          columns: ['Level', 'New', 'Rising', 'Common'],
          rows: [
            ['1', '150', '850', '2,300'],
            ['2', '250', '940', '3,000'],
            ['3', '350', '1,000', '4,000'],
            ['4', '450', '1,200', '6,500'],
            ['5', '550', '1,600', '11.6K'],
          ],
        },
      },
      {
        heading: 'Prestige for Senior and Superior Lord',
        text: 'From here every level needs almost twice as much as the one before.',
        table: {
          label: 'Prestige needed for Senior and Superior Lord',
          columns: ['Level', 'Senior', 'Superior'],
          rows: [
            ['1', '19.9K', '312K'],
            ['2', '34.6K', '542K'],
            ['3', '59.9K', '1.02M'],
            ['4', '104K', '2.04M'],
            ['5', '180K', '?'],
          ],
        },
        note: 'Superior Lord 5 and the newer Transcendent Lord are still missing here.',
      },
      {
        heading: 'What a higher level gives',
        points: [
          'The biggest jump comes at the very start: at New Lord 5 you can already collect 8 times instead of 3.',
          'Later the limits grow slowly, but the government affairs limit goes up with every level.',
          'Many levels also let you pick a knight you do not have yet.',
        ],
        table: {
          label: 'Daily limits by Lord Level',
          columns: ['Level', 'Silver', 'Affairs', 'Arena'],
          rows: [
            ['Start', '3', '3', '6'],
            ['New 5', '8', '8', '6'],
            ['Rising 5', '11', '13', '6'],
            ['Common 5', '12', '18', '8'],
            ['Senior 5', '14', '23', '12'],
            ['Superior 5', '16', '28', '14'],
          ],
        },
      },
      {
        heading: 'Negotiation points per minute',
        points: [
          'What counts is the level of the lord who opened the table, not yours. Sit with the highest lord of your alliance.',
          'One table of a Superior Lord 5 gives as much as 16 tables of a Superior Lord 1.',
          'Your title adds a bonus: Baron 2%, Viscount 3%, Earl 4%, Duke 7%, King 10%.',
        ],
        table: {
          label:
            'Scroll Points per minute by the Lord Level of the table owner',
          columns: ['Level', 'Common', 'Senior', 'Superior'],
          rows: [
            ['1', '1', '8', '128'],
            ['2', '2', '16', '256'],
            ['3', '3', '32', '512'],
            ['4', '4', '64', '1,024'],
            ['5', '5', '96', '2,048'],
          ],
        },
      },
      {
        heading: 'Where prestige comes from',
        points: [
          'Knights Parade is the fastest source. How much you get depends on your place, and a knight can enter only once a week.',
          'Government affairs come back every 30 minutes. Always take the prestige option: it pays more as your Lord Level grows.',
          'Daily quests give about 300 a day and the three congratulations in the rankings 60.',
          'The Alliance store sells 3 Prestige Chests a day for 200 Alliance Coins each. The Banquet store can be refreshed 3 times a day for free to look for more.',
          'Good places in events give chests with 50 prestige, sometimes 500.',
        ],
      },
      {
        heading: 'How to speed it up',
        points: [
          'Send spare knights to the cheap parades every day and keep your best ones for an Advanced Parade at the end of the week.',
          'Save Political Letters until at least Senior Lord 1. Each one is worth more on a higher level.',
          'Play Outpost for prestige early on. Later save your soldiers for events that rank them.',
          'Quests and congratulations alone would take more than two years to reach Superior Lord, so never skip parades and affairs.',
        ],
      },
      {
        heading: 'About these numbers',
        text: 'The numbers come from the One Chilled Gamer guides (2024) and have not been checked in the current version of the game yet.',
      },
    ],
  },
  {
    id: 'daily-plan',
    title: 'Daily & Weekly Plan',
    subtitle: 'A checklist that starts over by itself',
    icon: 'calendar',
    seo: {
      title: "King's Choice Daily & Weekly Checklist",
      description:
        "A free King's Choice daily and weekly checklist: tick off quests, parades, balls and chests. It remembers your ticks and starts over by itself.",
    },
    blocks: [
      {
        heading: 'Every time you open the game',
        points: [
          'Collect silver, grain and soldiers. A full limit means lost resources.',
          'Handle government affairs and take the prestige.',
          'Greet your lovers.',
          'Send your specialist knights to the University again.',
        ],
      },
      {
        heading: 'Once a day',
        checklist: {
          key: 'daily-plan',
          renewal: 'day',
          items: [
            {
              title: 'Daily quests',
              text: 'About 300 prestige and basic items.',
            },
            {
              title: 'Congratulate in the rankings',
              text: 'Three times: 60 prestige and a chance of free gold.',
            },
            {
              title: 'Ballroom with 5 lovers',
              text: 'Pick the lovers of your specialist knights.',
            },
            {
              title: 'Knights Parade',
              text: 'Use spare knights, your best ones wait for the big parade.',
            },
            {
              title: 'Prestige Chests',
              text: 'Three in the Alliance store, then refresh the Banquet store three times.',
            },
            {
              title: 'Arena',
              text: 'Use all attempts for Talent EXP and skill points.',
            },
            {
              title: 'Alliance work',
              text: 'Alliance Construction, Road Construction and Dragon Bounty.',
            },
            { title: 'Castle visits', text: 'Free gold.' },
            {
              title: 'Three banquets',
              text: 'Pay with silver, not with gold.',
            },
            {
              title: 'Hunting Grounds and Pirate Invasion',
              text: 'Once each.',
            },
            { title: 'Champagne Fair', text: 'Three times.' },
            {
              title: 'Naval Expedition',
              text: 'Take the cheap points and stop when the silver price climbs.',
            },
            {
              title: 'Long Negotiation',
              text: 'Before a longer break, sit at the table of the highest lord you can find. It can last 9 hours.',
            },
          ],
        },
        note: 'Short on time? Start at the top. The ticks stay in this browser and clear by themselves every day.',
      },
      {
        heading: 'Once a week',
        checklist: {
          key: 'weekly-plan',
          renewal: 'week',
          items: [
            {
              title: 'Best knights in an Advanced Parade',
              text: 'Do it before the weekly reset, each knight can enter once.',
            },
            {
              title: 'Choose one ranking event',
              text: 'Save for it. In the others just take the rewards you reach anyway.',
            },
            {
              title: 'Level knights by their talents',
              text: 'Three times the talents means about three times the level.',
            },
            {
              title: 'Plan equipment',
              text: 'Look two ranks ahead and only for your four specialists.',
            },
          ],
        },
        note: 'This list clears on Monday.',
      },
      {
        heading: 'About this plan',
        text: 'Put together from player guides and tips of active players. The game changes, so something may be missing or work differently on your server.',
      },
    ],
  },
  {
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
  },
];

/** /progression for the first page, /progression/:id for the others. */
export function progressionPath(id: string): string {
  return id === PROGRESSION_SECTIONS[0].id
    ? PROGRESSION_PATH
    : `${PROGRESSION_PATH}/${id}`;
}
