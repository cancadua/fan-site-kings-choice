import { defineShortGuide } from '../event-guide.schema';

export const magicTowerGuide = defineShortGuide('Magic Tower', {
  intro:
    'Send squads up a tower, collect runestones and leave at the right moment. Your score is settled when you withdraw.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'On the way you can challenge other lords, trade with them and compete for resources.',
        'Runestones can be collected and upgraded on the way up.',
        'The bar holds 40 Energy and an empty one is full after 4 hours.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Set your exit before you enter',
      text: "The whole event is about leaving in time. Choose a floor or a score where you stop, and don't change it in the middle of a good run.",
    },
    {
      heading: "Trade what you can't upgrade",
      text: 'Spare runestones are worth more to a lord who needs them. Offer them before you withdraw.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so point values are missing until we see them in the game. Length and energy are confirmed by an active player.",
});
