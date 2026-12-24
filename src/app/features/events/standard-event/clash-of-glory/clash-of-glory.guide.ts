import { defineShortGuide } from '../event-guide.schema';

export const clashOfGloryGuide = defineShortGuide('Clash of Glory', {
  intro:
    'Join the Royal or the Imperial Knights and lead your teams against enemy commanders for Glory Points.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'The winning faction decides the final glory.',
        'Each edition features legendary knights. You choose one to represent you.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Choose the side with your alliance',
      text: 'The faction result changes your own, so where your strongest friends go matters more than the name.',
    },
    {
      heading: 'Read the knight list first',
      text: 'Every edition has its own legendary knights. See who is there before you choose your representative.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so limits and point values are missing until we see them in the game.",
});
