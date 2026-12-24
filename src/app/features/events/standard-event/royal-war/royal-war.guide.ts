import { defineShortGuide } from '../event-guide.schema';

export const royalWarGuide = defineShortGuide('Royal War', {
  intro:
    'Your soldiers fight rebels on your own server. A cross-server war follows, with requirements of its own.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'The Rebel Battlefield is open from the start since July 2026.',
        'The cross-server part still has to be unlocked.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Never keep soldiers at home',
      text: 'You can send troops to the Rebel Battlefield at any time, so there is no reason to leave them idle overnight.',
    },
    {
      heading: 'Swap skills between fights',
      text: "Hold a skill to equip, replace or remove it. A set for rebels isn't always the best one against lords.",
    },
    {
      heading: 'Prepare a pet',
      text: 'Royal War has its own pet [[bloodline|bloodline]]. Look for it before the event, not during it.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so limits and point values are missing until we see them in the game.",
});
