import { ProgressionSection } from '../progression.schema';

export const prestige: ProgressionSection = {
  id: 'prestige',
  title: 'Prestige & Lord Level',
  subtitle: 'Thresholds, limits and the fastest sources',
  icon: 'crown',
  seo: {
    title: "King's Choice Prestige & Lord Level Guide",
    description:
      "King's Choice Lord Level guide: prestige needed for every level, what each rank unlocks, Knights Parade rewards and the best daily sources of prestige.",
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
        'At higher levels your Negotiation table pays many times more.',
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
      heading: 'Where prestige comes from',
      points: [
        'Knights Parade gives the most at once, see below.',
        'Endless War pays 5 for every wave and starts over every day. An account that clears 91 waves gets 455 a day, more than from all daily quests.',
        'Daily quests give up to 280, or 300 with a Monthly and a Yearly Card. The three congratulations in the rankings add 60.',
        'Government affairs come back every 30 minutes. Always take the prestige option: it pays more as your Lord Level grows.',
        'A Prestige Chest gives 50 for 200 Alliance Coins. We could buy 7 a day.',
      ],
      links: [
        { label: 'Endless War', route: '/progression/expeditions' },
        { label: 'Negotiation', route: '/progression/negotiation' },
      ],
    },
    {
      heading: 'Knights Parade',
      text: 'There are three parades: Newbie, Standard and Advanced, each with its own certificate. The best 20 lords get a reward. You send 1 to 5 knights, and each knight can go once a week. You cannot call them back.',
      points: [
        'Every parade has a theme: one attribute, such as Intellect, or all of them together. Only the theme counts, so match your knights to it.',
        'Always send 5. Every knight gets Talent EXP, a tenth of the prestige you win.',
        'The place counts, not the distance. In an Advanced parade the 5th lord had 20 times less Intellect than the 4th and got the same reward.',
        'Some parades are half empty. In a Newbie one only two lords came, so a very weak team took 750 prestige.',
        'With 35 knights you can enter a parade every day of the week.',
        'Buy certificates before Prestige Chests. The Advanced one costs 1,120 coins, and even 6th place pays 1,200 prestige. Chests for the same coins give 250.',
        'A pet with the Knights Parade bloodline adds 35, 60 or 100 prestige. The number is fixed, so it helps most in a Newbie parade.',
      ],
      table: {
        label: 'Prestige by place in the three parades',
        columns: ['Place', 'Newbie', 'Standard', 'Advanced'],
        rows: [
          ['1st', '1,000', '2,000', '4,000'],
          ['2nd', '750', '?', '3,000'],
          ['3rd', '?', '?', '2,000'],
          ['4th–5th', '?', '?', '1,600'],
          ['6th', '?', '?', '1,200'],
        ],
      },
      links: [{ label: 'Pets and bloodlines', route: '/progression/pets' }],
      note: 'Where we know both numbers, Newbie pays a quarter of Advanced.',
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
      text: 'Daily quests, Endless War, parades and store prices were read in the game in December 2026. The prestige needed for each level and the daily limits come from the One Chilled Gamer guides (2024) and still wait for a check.',
    },
  ],
};
