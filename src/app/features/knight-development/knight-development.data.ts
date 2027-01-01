// Content of the Knight Development guide: one entry per page (/knight-development/:id).
export interface Paragraph {
  text: string[];
  items?: string[];
}

export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  content: Paragraph[];
  subsections?: Subsection[];
}

export interface Subsection {
  title: string;
  content: Paragraph[];
}

export const KNIGHT_SECTIONS: Section[] = [
  {
    id: 'overview',
    title: 'Knight Development Guide',
    subtitle: 'Advanced optimization for serious players',
    content: [
      {
        text: [
          'Good knight development makes the most of the resources you have.',
          'The biggest mistake players make is trying to improve every knight.',
          'Build a few highly specialized knights instead, and save resources for ranking events.',
        ],
      },
    ],
    subsections: [
      {
        title: 'Knight selection',
        content: [
          {
            text: [
              'Every set of knights specializes in one of the four attributes: Strength, Intellect, Leadership or Charisma. Each set has its own aura that helps all knights in it. When you choose a knight, compare:',
            ],
            items: [
              'Additional aura percentage bonuses',
              'Combined amount of talents in the main attribute. The stars of a talent, 1★ to 6★, show how much one upgrade adds',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'golden-rule',
    title: 'The Golden Rule',
    subtitle: 'The foundation of success',
    content: [
      {
        text: [
          'You should quickly have four main specialists, each maximized in their respective attribute.',
          'Many players incorrectly spread edicts across multiple knights, which permanently slows growth because talents and levels multiply each other.',
          "The game's attribute formula scales with both level and talents, so concentrating investment is mathematically superior.",
        ],
      },
    ],
    subsections: [
      {
        title: 'Strength specialist',
        content: [
          {
            text: [
              'Strength → Arthurian Knight. Guinevere, due to her 5★ intellect talent, is superior to other Arthurians for a quicker silver snowball; later in the game she is equal to the others in the set.',
            ],
            items: [
              'Knight Power',
              'War of Conquest',
              'Outpost',
              'Arena damage',
              'Scarlet Beauty',
              'School of Athens',
            ],
          },
        ],
      },
      {
        title: 'Intellect specialist',
        content: [
          {
            text: [
              "Intellect → Monarch. In the very early game use Dante while focusing on his lover charm, then move to a Monarch once his aura is better than Dante's intellect percentage lover boost.",
            ],
            items: [
              'Silver income → knight levels',
              'Naval Expeditions',
              'War of Conquest (crucial early game and for the long-term snowball)',
              'Snow Mountain Exploration',
              'Outpost',
            ],
          },
        ],
      },
      {
        title: 'Leadership specialist',
        content: [
          {
            text: [
              'Leadership → Scholar. Da Vinci is superior at every point of the game: more leadership talents than Homer (the main Scholar attribute) and more Strength talents than the remaining Scholars, which is desired for multiple events. Prefer leadership over charisma because soldier income consumes grain.',
            ],
            items: [
              'Grain income → pet food',
              'Soldier production',
              'Outpost',
              'Realm Revival',
            ],
          },
        ],
      },
      {
        title: 'Charisma specialist',
        content: [
          {
            text: ['Charisma → Epic Hero.'],
            items: ['Soldier production', 'Outpost', 'Throne of the Wolves'],
          },
        ],
      },
    ],
  },
  {
    id: 'power-breakdown',
    title: 'Actual State Power',
    subtitle: 'Understanding the math behind growth',
    content: [
      {
        text: [
          "Every knight's attribute roughly comes from: Level × Talent × Percentage Bonuses",
          'Percentage bonuses come from: Lovers, Aura, Negotiation, Decor, and some global buffs.',
          'Books are flat bonuses only: they do NOT scale with level.',
        ],
      },
    ],
    subsections: [
      {
        title: 'The book revelation',
        content: [
          {
            text: [
              'Putting a Strength Book on a Level 40 knight adds exactly the same State Power as putting it on a Level 500 knight.',
              'Books can safely be placed almost anywhere (unless planning Arena specialization).',
              'This surprises many players but is crucial to understand.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'intellect-priority',
    title: 'The Hidden Snowball',
    subtitle: 'Why silver income is a hidden gem',
    content: [
      {
        text: [
          'Most new players think that Strength is always the main goal. But high Intellect gives:',
        ],
        items: [
          'More silver → More knight levels → More State Power → More Knight Power',
        ],
      },
      {
        text: [
          'Silver income compounds forever. This is why almost every advanced guide recommends making Dante (or later a Monarch) one of your earliest priorities.',
          'It matters most early in the game. Later, when you have enough silver to keep up with your armor, it becomes much less important and you focus on Strength.',
          'Once there is enough silver for all your knights, the surplus goes to daily Naval Expeditions. Each further point there costs more silver, so take the cheap ones every day and leave the expensive ones.',
        ],
      },
    ],
  },
  {
    id: 'edict-mathematics',
    title: 'Edict Mathematics',
    subtitle: 'Maximizing talent investment',
    content: [
      {
        text: [
          'An edict tries to raise one talent of its attribute by a level. It can fail, and the more stars a talent has, the more often it fails.',
          'Never use a Strength edict on a 2★ Strength talent. Use it on a 5★ or 6★ one instead.',
          'After 8 failed edicts in a row the 9th is guaranteed, and every success resets the count. That hardly matters on a 1★ or 2★ talent, but on 6★ it makes an edict worth about 24% more on average.',
          'Talent EXP should upgrade 1★, 2★, 3★, and 4★ talents where cost per upgrade is lower.',
        ],
      },
    ],
    subsections: [
      {
        title: 'Advanced strategy',
        content: [
          {
            text: [
              'Save at least 9 edicts of one attribute and spend them one after another on the same talent, so one success is certain.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'knight-power',
    title: 'Knight Power vs State Power',
    subtitle: 'Two different metrics, different strategies',
    content: [
      {
        text: [
          'Knight Power is NOT your Strength Attribute. It depends mainly on: Knight Level, Strength Talents, Strength Books.',
          'Aura bonuses and lover percentage bonuses generally do NOT increase Knight Power, except when they directly add Strength talents.',
          'Approximate formula: Knight Power = 20 × Level × Strength Talents + Strength Book component',
        ],
      },
    ],
    subsections: [
      {
        title: 'Key insight',
        content: [
          {
            text: [
              'A level 400 knight with huge strength talents beats a level 200 knight with massive aura.',
              'This is why Strength Books should be spread across permanent knights (each next book on the same knight gives less).',
              '100 books on one knight is much worse than 10 books on ten knights.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'aura-knights',
    title: 'Aura Knights',
    subtitle: 'The ultimate knight investment',
    content: [
      {
        text: [
          'Exchange Knights become your permanent core. Each new knight collected increases aura effectiveness across the set, making the whole set more valuable than focusing on only one member.',
        ],
      },
    ],
    subsections: [
      {
        title: 'Aura sets',
        content: [
          {
            text: [],
            items: [
              'Arthurians → Strength aura',
              'Scholars → Leadership aura',
              'Monarchs → Intellect aura',
              'Epic Heroes → Charisma aura',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'progression-stages',
    title: 'Progression Stages',
    subtitle: 'How to evolve over time',
    content: [
      {
        text: [
          'Your account progression follows distinct phases. Each requires different resource allocation and strategic focus.',
        ],
      },
    ],
    subsections: [
      {
        title: 'Stage 1: Days 1–30',
        content: [
          {
            text: [
              'Objective: Unlock every daily activity, maximize silver production, establish four specialists.',
              'Forget rankings. Big spenders own the first month. You build the engine.',
            ],
          },
        ],
      },
      {
        title: 'Before Aura Knights',
        content: [
          {
            text: [],
            items: [
              'Strength → Edward, then Magellan, but you swap to an Arthurian very quickly',
              'Leadership → Francis Drake, then Galileo, but you get an aura Scholar really quickly',
              'Charisma → Edward, then Bertrand',
              'Intellect → Dante, then Magellan',
            ],
          },
        ],
      },
      {
        title: 'After unlocking Aura Knights',
        content: [
          {
            text: [
              'Switch Strength and Leadership to aura knights as soon as you can. Switch Intellect and Charisma only when the aura is better than the lover boosts.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'university-optimization',
    title: 'University Optimization',
    subtitle: 'Free talent EXP every day',
    content: [
      {
        text: [
          'Many players waste University seats. Never leave seats empty: they are free Talent EXP every day.',
        ],
      },
    ],
    subsections: [
      {
        title: 'Rules',
        content: [
          {
            text: [],
            items: [
              'Keep your highest level knights in the University at all times.',
              'Keep the knights you want to raise later, such as high VIP ones, waiting until your main knights have their seats.',
            ],
          },
        ],
      },
    ],
  },
];
