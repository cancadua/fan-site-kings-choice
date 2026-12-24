import { defineShortGuide } from '../event-guide.schema';

export const royalEncountersGuide = defineShortGuide('Royal Encounters', {
  intro:
    'Spin a compass and move around a board full of surprises. Finished laps bring rare mounts and event points.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'Movement is random, encounters are on the way.',
        'Event points unlock separate rewards.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Think in full laps',
      text: 'The mounts come from finished laps. Before you pay for extra spins, check if they are enough to close the lap.',
    },
    {
      heading: 'Start with the prize you want',
      text: 'Look up how many laps your mount needs on the first day. If it is out of reach, play only the free spins.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so limits and point values are missing until we see them in the game.",
});
