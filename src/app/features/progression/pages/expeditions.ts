import { ProgressionSection } from '../progression.schema';

export const expeditions: ProgressionSection = {
  id: 'expeditions',
  title: 'Endless War, Naval & Patrol',
  subtitle: 'What the daily adventures really pay',
  icon: 'ship',
  seo: {
    title: "King's Choice Endless War, Naval Expedition & Patrol",
    description:
      "What daily adventures pay in King's Choice: prestige from Endless War, rewards from 100 Naval Expeditions, Intellect discounts and Patrol tips.",
  },
  blocks: [
    {
      heading: 'Endless War',
      text: 'You pay with soldiers and fight wave after wave. Progress starts over every day.',
      points: [
        'Every wave pays 5 prestige. The rest of the loot is random.',
        'Higher Strength means fewer lost soldiers, so you reach more waves with the same army.',
        'It is one of the best daily sources of prestige: 91 waves bring more than all daily quests together.',
        'Do not empty your army before an event that needs soldiers.',
      ],
      table: {
        label: 'Rewards for 91 waves on two days',
        columns: ['Reward', 'Day 1', 'Day 2'],
        rows: [
          ['Prestige', '455', '455'],
          ['Talent EXP', '210', '360'],
          ['Attribute books', '47', '44'],
          ['Prestige Chests', '2', '–'],
        ],
      },
    },
    {
      heading: 'Naval Expedition',
      text: 'You pay with silver. There are 5 kinds of ships, and each trip has a chance to bring a better one. It starts over every day.',
      points: [
        'It is the best use of silver you do not need: it turns it into Gold and gifts.',
        'Keep the intimacy and charm gifts for rankings. At this rate a month brings about 800 of each.',
        'A better ship brings better rewards for the same price. The price depends only on the stage, so make your trips while it is still low.',
        'After 100 trips we were at stage 21, so a stage takes about 5 trips.',
        'We got 70 to 120 Gold a day. In a month that is close to 3,000 for free.',
        'At stage 21 one trip costs 4.3B silver, already with a 27% discount. Stop at the stage your income can carry every day.',
      ],
      table: {
        label: 'Rewards for 100 expeditions on two days',
        columns: ['Reward', 'Day 1', 'Day 2'],
        rows: [
          ['Gold', '90', '120'],
          ['Intimacy gifts', '27', '25'],
          ['Charm gifts', '26', '34'],
          ['Attribute books', '27', '23'],
        ],
      },
    },
    {
      heading: 'Silver discount from Intellect',
      text: 'Expedition skills lower the silver price. Only your best one counts, they do not add up.',
      points: [
        'The first 100M Intellect already give 20%. The next 900M add only 10% more.',
        'Before a long series, check if you are close to the next step.',
        'There are smaller steps below 60M too.',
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
      heading: 'Patrol',
      points: [
        'One move costs 1 Stamina. It comes back with time, and Wine restores it at once. Naval Expeditions drop Wine.',
        'Fortune decides what happens on the way. Raise it before you spend Stamina, because low Fortune brings trouble.',
        'You can raise Fortune with resources, so keep Gold for something else. VIP players can also restore it with Gold a few times a day.',
        'You can hold clues to 5 lovers at once. Meeting a lover raises Intimacy, and at a certain level she joins your palace.',
        'After you break up with a lover you will not meet her on patrol again and get no more clues about her.',
      ],
    },
    {
      heading: 'Castle visits and titles',
      points: [
        'One visit a day to a lord with a title brings you a reward. He gets 1 popularity point, so visit somebody from your alliance.',
        'Win a title in a ranking event and you become the Castle Warden. Your avatar then stands in that castle, and the newest Warden is shown first.',
        'Titles also unlock Title Achievements with rewards of their own.',
      ],
    },
    {
      heading: 'About these numbers',
      text: 'Rules, rewards and discounts were read in the game in December 2026, on one strong account. Your numbers will be different, the proportions should be similar.',
    },
  ],
};
