import { ProgressionSection } from '../progression.schema';

export const dailyPlan: ProgressionSection = {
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
            title: 'Sign-in and video rewards',
            text: 'Free items for a minute of your time.',
          },
          {
            title: 'Castle visit',
            text: 'One a day, to any lord with a title.',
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
            title: 'Pets',
            text: 'Use the petting chances and check the new pet in the Pet Shop.',
          },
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
      links: [
        { label: 'Alliance work', route: '/progression/alliance-work' },
        { label: 'Expeditions', route: '/progression/expeditions' },
        { label: 'Negotiation', route: '/progression/negotiation' },
      ],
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
      text: 'Chests open at 15, 30, 50, 80 and 120 points. The quests make 140 together, so you can leave out 20.',
      points: [
        'Saving edicts and soldiers for an event? Skip the edict and the Outpost quest. The rest still makes exactly 120.',
        'Every point also brings 2 prestige, so the two skipped quests cost you 40.',
        'A Monthly and a Yearly Card add 5 points each.',
        'VIP EXP you get from daily quests does not count in recharge events.',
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
      heading: 'About this plan',
      text: 'The quests and their points were read in the game in December 2026. The rest comes from player guides and tips of active players, so something may work differently on your server.',
    },
  ],
};
