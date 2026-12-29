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
          'The lord who opened the table got 20% more on top of his title at the table we checked. If you are the highest lord, open one yourself.',
          'A Cooperation Card protects a lord for 30 minutes, and several cards add up. The Alliance Store sells 4 a day.',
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
        heading: 'What the scrolls buy',
        points: [
          'Decrees strengthen all your knights at once. There are four lines, one for each attribute.',
          'Low levels add 1★ and 2★ talent levels. The first 3★ and 4★ ones come just before level 30.',
          'High levels are a long project: Strength level 30 costs 64M scrolls. At a table that pays 1,024 a minute it takes about 43 days without a break.',
        ],
      },
      {
        heading: 'Where prestige comes from',
        points: [
          'Knights Parade gives the most at once, see below.',
          'Endless War pays 5 for every wave and starts over every day. An account that clears 91 waves gets 455 a day, more than from all daily quests.',
          'Daily quests give up to 280, or 300 with a Monthly and a Yearly Card. The three congratulations in the rankings add 60.',
          'Government affairs come back every 30 minutes. Always take the prestige option: it pays more as your Lord Level grows.',
          'A Prestige Chest gives 50 for 200 Alliance Coins. We could buy 7 a day.',
        ],
      },
      {
        heading: 'Knights Parade',
        text: 'The best 20 lords get a reward. You send 1 to 5 knights, and each knight can go once a week.',
        points: [
          'Always send 5. Every knight gets Talent EXP, a tenth of the prestige you win.',
          'The place counts, not the distance. In the bigger parade the 5th lord had 20 times less Intellect than the 4th and got the same reward.',
          'Many parades are half empty. In the smaller one only two lords came, so a very weak team took 750 prestige.',
          'With 35 knights you can enter a parade every day of the week.',
          'Buy certificates before Prestige Chests. The dearest one costs 1,120 coins, and even 6th place in the bigger parade paid 1,200 prestige. Chests for the same coins give 250.',
        ],
        table: {
          label: 'Prestige by place in two parades',
          columns: ['Place', 'Smaller', 'Bigger'],
          rows: [
            ['1st', '1,000', '4,000'],
            ['2nd', '750', '3,000'],
            ['3rd', '?', '2,000'],
            ['4th–5th', '?', '1,600'],
            ['6th', '?', '1,200'],
          ],
        },
      },
      {
        heading: 'How to speed it up',
        points: [
          'Raise Strength: it lowers your losses in Endless War, so the same soldiers clear more waves.',
          'Send spare knights to the cheap parades and keep your best ones for an Advanced Parade at the end of the week.',
          'Save Political Letters until at least Senior Lord 1. Each one is worth more on a higher level.',
          'Quests and congratulations alone would take more than two years to reach Superior Lord, so never skip parades, affairs and Endless War.',
        ],
      },
      {
        heading: 'About these numbers',
        text: 'Daily quests, Endless War, parades, decrees and store prices were read in the game in December 2026. The prestige needed for each level and the daily limits come from the One Chilled Gamer guides (2024) and still wait for a check.',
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
              text: 'Reach 120 points for the last chest. The list is below.',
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
              title: 'Endless War',
              text: 'Go as far as your soldiers allow: 5 prestige for every wave, and it starts over every day.',
            },
            {
              title: 'Knights Parade',
              text: 'Send 5 spare knights, your best ones wait for the big parade.',
            },
            {
              title: 'Prestige Chests',
              text: 'In the Alliance Store, then refresh the Banquet store three times.',
            },
            {
              title: 'Arena',
              text: 'Use all attempts for Talent EXP and skill points.',
            },
            {
              title: 'Alliance Construction',
              text: 'Twice: once with Gold and once with an item.',
            },
            {
              title: 'Road Construction and dungeons',
              text: 'Every knight can go once a day to each, so send all of them. Then claim the dungeon chests.',
            },
            {
              title: 'Castle visit',
              text: 'One a day. Pick any lord with a title.',
            },
            {
              title: 'Patrol',
              text: 'Keep your Fortune high, it decides if you meet something good or bad.',
            },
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
              text: 'Gold and gifts for silver. Stop when the price climbs too high.',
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
        heading: 'Daily quest points',
        text: 'Together the quests make 140 points, and the last chest opens at 120. So you can leave out 20.',
        points: [
          'Saving edicts and soldiers for an event? Skip the edict and the Outpost quest. The rest still makes exactly 120.',
          'Every point also brings 2 prestige, so the two skipped quests cost you 40.',
          'A Monthly and a Yearly Card add 5 points each.',
        ],
        table: {
          label: 'Points for daily quests',
          columns: ['Quest', 'Times', 'Points'],
          rows: [
            ['Claim Fair rewards', '6', '10'],
            ['Upgrade knights', '10', '10'],
            ['Win in the Outpost', '2', '10'],
            ['Use an edict', '1', '10'],
            ['Greet lovers', '12', '10'],
            ['Attend balls', '3', '10'],
            ['Go on patrol', '12', '10'],
            ['Fight in the Arena', '4', '10'],
            ['Guide heirs', '10', '10'],
            ['Congratulate players', '3', '5'],
            ['Collect silver', '15', '5'],
            ['Collect grain', '15', '5'],
            ['Recruit soldiers', '15', '5'],
            ['Handle affairs', '15', '5'],
            ['Visit a castle', '1', '5'],
            ['Alliance Construction', '1', '5'],
            ['Alliance dungeon', '1', '5'],
            ['Attend a banquet', '1', '5'],
            ['Study at the University', '4', '5'],
          ],
        },
      },
      {
        heading: 'Naval Expedition',
        points: [
          'You pay with silver, and every day it starts over with cheap ships. The first 100 expeditions brought us 90 and 120 Gold on two days.',
          'They also give intimacy gifts, charm gifts and books. Keep them for rankings.',
          'Higher Intellect lowers the silver price. Only your best discount counts.',
        ],
        table: {
          label: 'Silver discount by total Intellect',
          columns: ['Intellect', 'Silver'],
          rows: [
            ['60M', '−16%'],
            ['80M', '−18%'],
            ['100M', '−20%'],
            ['300M', '−23%'],
            ['500M', '−25%'],
            ['700M', '−27%'],
            ['1B', '−30%'],
          ],
        },
      },
      {
        heading: 'What to buy with Alliance Coins',
        points: [
          'Certificates for Knights Parade first: they bring the most prestige for a coin.',
          'Iron gear costs 290, three Novice pieces that make one cost 300. Buy Iron if you need it.',
          "Explorer's Torches have no daily limit, so keep your coins and buy them just before Scarlet Beauty.",
          'Silver Coupons help only new players: one gives 100,000 silver.',
        ],
        table: {
          label: 'Prices and daily limits in the Alliance Store',
          columns: ['Item', 'Coins', 'A day'],
          rows: [
            ['Advanced Certificate', '1,120', '1'],
            ['Standard Certificate', '630', '1'],
            ['Newbie Certificate', '?', '1'],
            ['Prestige Chest', '200', '7'],
            ['Cooperation Card', '100', '4'],
            ['Honor Medal Chest', '300', '8'],
            ["Iron Knight's gear", '290', '6'],
            ["Novice Knight's gear", '100', '9'],
            ['Conscription Draft', '10', '10'],
            ['Silver Coupon', '10', '10'],
            ["Explorer's Torch", '300', '–'],
          ],
        },
        note: 'Read on one account. The daily limits can be different on yours.',
      },
      {
        heading: 'About this plan',
        text: 'Quests, prices and discounts were read in the game in December 2026. The rest comes from player guides and tips of active players, so something may work differently on your server.',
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
