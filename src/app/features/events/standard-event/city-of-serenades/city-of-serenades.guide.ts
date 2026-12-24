import { defineShortGuide } from '../event-guide.schema';

export const cityOfSerenadesGuide = defineShortGuide('City of Serenades', {
  intro:
    'Collect instruments, combine them and perform in different cities. Your faction competes for control of each city.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'Instruments can be collected, upgraded and combined.',
        'You win a city by gaining fans there, together with your faction.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Pick cities together',
      text: "City control is a team result. Agree in your faction where to perform, so your fans don't end up spread over every city.",
    },
    {
      heading: 'Combine before you perform',
      text: 'New instruments can be combined into better ones. Check that before every performance, not at the end of the day.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so point values are missing until we see them in the game. The length is confirmed by an active player.",
});
