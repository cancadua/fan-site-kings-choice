import { ProgressionSection } from '../progression.schema';

export const allianceWork: ProgressionSection = {
  id: 'alliance-work',
  title: 'Alliance Work & Store',
  subtitle: 'Dungeons, roads and what to buy with your coins',
  icon: 'shield',
  seo: {
    title: "King's Choice Alliance Guide: Dungeons, Roads & Store",
    description:
      "King's Choice alliance guide: Dragon Bounty HP and upgrades, Road Construction, daily contribution and what to buy first in the Alliance Store.",
  },
  blocks: [
    {
      heading: 'Your part every day',
      points: [
        'Alliance Construction twice: once with Gold and once with an item. The alliance gets EXP and Wealth, you get Alliance Coins and Contribution Points.',
        'Send all your knights to a dungeon. Each one can fight once a day, in Dragon Bounty or in Demonwyrm Trials.',
        'Send all your knights to Road Construction. It has its own limit of once a day for each knight.',
        'Claim the dungeon chests. Everybody in the alliance gets them when a monster with a reward falls, also those who did not fight.',
      ],
    },
    {
      heading: 'Dungeons',
      points: [
        'Damage depends on Knight Power, so your best knights matter most. Weak ones still bring coins.',
        'Dungeons bring up to 20 Contribution Points a day, and Alliance Coins or Trial Coins on top.',
        'A Challenge Badge gives a knight one more fight.',
        'A pet with the Dragon Bounty bloodline turns 10, 20 or 30% of spillover damage into normal damage. It needs Physique and Friendliness.',
        'Leaders and deputies open dungeons with Alliance Wealth. Elites can open one too, but only with Gold.',
        'A higher alliance level unlocks stronger dragons. Level 11 opens the Dragon of Resurrection, whose HP never runs out.',
      ],
      table: {
        label: 'Total HP of Dragon Bounty dungeons',
        columns: ['Dragon', 'Stage 1', 'Stage 51'],
        rows: [
          ['Lv. 1 Poisonous', '1.6M', '4.8M'],
          ['Lv. 2 Scarlet', '3.6M', '10.8M'],
          ['Lv. 3 Blizzard', '8.4M', '25.2M'],
          ['Lv. 5', '23.2M', '69.6M'],
          ['Lv. 6 Thunder', '29M', '87M'],
          ['Lv. 7 Mountain', '47.3M', '141.8M'],
          ['Lv. 10 Lava', '266M', '798M'],
        ],
      },
      note: 'Levels 4, 8 and 9 are still missing.',
    },
    {
      heading: 'For leaders: when to upgrade',
      points: [
        'Every stage adds 4% of the starting HP and better rewards. Stage 51 is the last one, with three times the HP.',
        'Upgrade when your alliance clears the dungeon with damage to spare. A monster that does not fall brings nothing to the alliance.',
        'Count your real daily damage first. It shows which level you can clear every day.',
        'Demonwyrm Trials are expensive: 11,520 Alliance Wealth for the first upgrade at level 3 and 52,920 for stage 39 at level 4.',
      ],
    },
    {
      heading: 'Road Construction',
      points: [
        'Every spot asks for a different talent. Keep knights with that talent for it and send the others where anyone fits.',
        'Each knight you send brings Alliance Coins and Contribution Points.',
        'Connect cities to get their rewards. When all of them are connected, the next area opens.',
        'Map and city rewards start over every 30 days. A city you are close to connecting should come first near the end.',
      ],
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
      heading: 'About these numbers',
      text: 'Rules, dungeon HP and prices were read in the game in December 2026, in one alliance.',
    },
  ],
};
