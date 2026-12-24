import { defineShortGuide } from '../event-guide.schema';

export const emperorsJourneyGuide = defineShortGuide("Emperor's Journey", {
  intro:
    'A season made of several events. You collect Journey Points, and only part of the field moves on to the next stage.',
  rules: [
    {
      heading: 'What Journey Mode does',
      points: [
        'It raises the Journey Points you earn.',
        'In return, the event you are playing stops giving you its own points.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Turn it on late',
      text: 'Reach the event reward or rank you want first. After that, [[journey-mode|Journey Mode]] costs you little and speeds up the season.',
    },
    {
      heading: "Don't count on a frozen rank",
      text: 'Your event score stops, but other players keep scoring. If an attack takes points from you, you can win back only what you had when you switched.',
    },
    {
      heading: 'Beat strong bosses before you switch',
      text: 'In Mysterious Desert, higher bosses give no event points once Journey Mode is on.',
    },
    {
      heading: 'Pick your decoration yourself',
      text: "A title can come with several sets. If you don't choose within 72 hours, the game takes the newest one.",
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so limits and point values are missing until we see them in the game.",
});
