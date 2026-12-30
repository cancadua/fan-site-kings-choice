import { ProgressionSection } from '../progression.schema';

export const negotiation: ProgressionSection = {
  id: 'negotiation',
  title: 'Negotiation & Decrees',
  subtitle: 'Whose table to join, who wins the seat and what scrolls buy',
  icon: 'scroll',
  seo: {
    title: "King's Choice Negotiation Guide: Titles, Seats & Decrees",
    description:
      "King's Choice Negotiation guide: Scroll Points per minute for every lord, which title wins a seat, how to protect it and what the decrees give your knights.",
  },
  blocks: [
    {
      heading: 'Points per minute',
      points: [
        'What counts is the level of the lord who opened the table, not yours. Sit with the highest lord of your alliance.',
        'One table of a Superior Lord 5 gives as much as 16 tables of a Superior Lord 1.',
        'If you are the highest lord, open a table yourself. At the one we checked, its owner got 20% more on top of his title.',
        'A pet with the Negotiation bloodline raises your yield by 4, 8 or 12% when you hold a negotiation. It needs Physique and Obedience.',
        'A table stays open for 9 hours. At 1,024 a minute that is about 553,000 scrolls before bonuses. Sit down early: you are paid only for your own minutes.',
      ],
      table: {
        label: 'Scroll Points per minute by the Lord Level of the table owner',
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
      heading: 'Who wins the seat',
      text: 'When two lords want the same seat, the title decides first. Only equal titles are compared by Lord Level.',
      points: [
        "Titles from Emperor's Journey rank the same as the usual ones: Commander as King, Grand General as Duke.",
        'A title can have a name of its own. Ironclad General, for example, counts as Grand General.',
        'A Baron gets the small point bonus, but no priority. He is treated like a lord without a title.',
        'A table has 3 free seats, or 5 when the owner is a King or higher.',
        'The same order decides fights on Dragon Island.',
      ],
      table: {
        label: 'Seat priority and point bonus of titles',
        columns: ['Order', 'Title', 'Points'],
        rows: [
          ['1', 'Emperor', '?'],
          ['2', 'King, Commander', '+10%'],
          ['3', 'Duke, Grand General', '+7%'],
          ['4', 'Earl', '+4%'],
          ['5', 'Viscount', '+3%'],
          ['6', 'Baron', '+2%'],
        ],
      },
    },
    {
      heading: 'Keep your seat',
      points: [
        'A Cooperation Card protects a lord for 30 minutes, and several cards add up. The Alliance Store sells 4 a day for 100 coins each.',
        'Two hours of protection cost 400 coins, so use cards on the best tables only.',
        'Without cards, sit where few lords have a higher title than you.',
      ],
    },
    {
      heading: 'What decrees give',
      text: 'Scrolls pay for decrees. A decree strengthens all your knights at once.',
      points: [
        'There are four lines: Strength, Intellect, Leadership and Charisma. Every level gives an attribute, and most levels a talent level too.',
        'Low levels add mostly 1★ and 2★ talent levels. Up to level 29 the Strength line has only two 3★ levels and one 4★.',
        'Levels with a 4★ talent are the best ones: levels 30 and 33 give twice the attribute of the level before.',
        'Strength also lowers your losses in Endless War, and Intellect the silver price of Naval Expeditions.',
      ],
      table: {
        label: 'Strength decree, levels 29 to 35',
        columns: ['Level', 'Strength', 'Talent'],
        rows: [
          ['29', '+45,562', '3★ +1'],
          ['30', '+91,125', '4★ +1'],
          ['31', '+45,562', '1★ +1'],
          ['32', '+68,343', '3★ +1'],
          ['33', '+136,687', '4★ +1'],
          ['34', '+68,343', '2★ +1'],
          ['35', '+102,514', '?'],
        ],
      },
      note: 'The Strength line at level 29 adds 386,687 Strength in total, 12 levels to 1★ talents, 9 to 2★, 2 to 3★ and 1 to 4★. The other three lines on that account give 158,875, 10 levels to 1★ and 8 to 2★ each.',
    },
    {
      heading: 'Plan for the long run',
      points: [
        'Strength level 30 costs 64M scrolls. At 1,024 a minute that is about 116 full tables, or 43 days without a break. At 2,048 it is half of that.',
        'So a better table matters more than anything else. Help the highest lord of your alliance to the next level: everybody at the table earns from it.',
        'If two levels cost about the same, take the one with the 3★ or 4★ talent first.',
      ],
    },
    {
      heading: 'About these numbers',
      text: 'Title order, decree values, cards, the pet bonus, the 9 hours and 1,024 points a minute were read in the game in December 2026. We do not know yet if the 20% of the owner is the same at every table. The other points per minute, the bonuses of King and Baron, the rule for equal titles and the 5 seats of a King come from the One Chilled Gamer guides.',
    },
  ],
};
