import { defineGuide } from '../event-guide.schema';

export const dragonIslandTreasureHuntGuide = defineGuide(
  'Dragon Island Treasure Hunt',
  {
    intro:
      'Send ships to Dragon Island for crystals, while other lords try to take them. What counts is what reaches your harbor.',
    rules: [
      {
        heading: 'What counts',
        points: [
          'Dragon Crystals are your score.',
          'Crystals on a ship that is still at sea when the event ends are lost.',
          'An empty stamina bar is full after 4 hours.',
        ],
      },
      {
        heading: 'What others can see',
        points: [
          'Starting treasure mode sends a message to the whole server.',
          'Marked players are listed with their kingdom and alliance.',
        ],
      },
    ],
    tips: [
      {
        heading: 'Call the last ships home early',
        text: 'Plan backwards from the end of the event. A full ship that arrives a minute late brings nothing.',
      },
      {
        heading: 'Bring the right pet',
        text: "The event's own [[bloodline|bloodline]] gives extra stamina on your first visit of the day: 4, 8 or 12 by level. It needs a pet with Intelligence and Friendliness.",
      },
      {
        heading: 'Look in every day',
        text: 'That bonus is tied to the first visit of each day. On a busy day, one short visit still collects it.',
      },
      {
        heading: 'Choose the moment for treasure mode',
        text: 'Everybody hears about it. Start it when you have time to watch your ships, not just before you log off.',
      },
      {
        heading: 'Use failed attacks as a scout',
        text: 'Route records also keep the attacks your team lost. They show which lord is too strong before you spend your own stamina.',
      },
    ],
    source:
      "Based on the community wiki and the game's update notes up to December 2026. Length and stamina are confirmed by an active player, crystal values and travel times are still missing.",
  }
);
