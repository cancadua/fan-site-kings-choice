import { defineShortGuide } from '../event-guide.schema';

export const royalMineGuide = defineShortGuide('Royal Mine', {
  intro:
    'Mine for points and attack other lords for theirs. The last hour of the event is played by hand.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'Quick Mode is switched off only during the last hour of the final day.',
        'An empty bar is full after 4 hours.',
        'A pet with this [[bloodline|bloodline]] gives 5, 10 or 15 Stamina once a day. It needs Liveliness and Friendliness.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Trade practice battles',
      text: 'Lords from one server can fight practice battles. The attacker earns points as usual and the defender loses none. Agree with friends on your server and attack each other.',
    },
    {
      heading: 'Do the routine early',
      text: 'Use Quick Mode for ordinary mining before the last hour of the final day. After that you play every move yourself.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so point values are missing until we see them in the game. Length and energy are confirmed by an active player.",
});
