import { ProgressionSection } from '../progression.schema';

export const goals: ProgressionSection = {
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
        { label: 'Negotiation', route: '/progression/negotiation' },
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
};
