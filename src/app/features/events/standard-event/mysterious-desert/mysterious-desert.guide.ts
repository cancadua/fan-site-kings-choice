import { defineShortGuide } from '../event-guide.schema';

export const mysteriousDesertGuide = defineShortGuide('Mysterious Desert', {
  intro:
    'Your knights cross the desert for Jewels and bosses, and your alliance fights others for ancient ruins.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'A battle ends after 25 rounds. It was 20 before January 2026.',
        'Trying again after a lost fight costs Stamina every time.',
        'You are full again 4 hours after you use the last Stamina.',
        'A pet with this [[bloodline|bloodline]] gives 5, 10 or 15 Stamina once a day. It needs Obedience and Friendliness.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Bring enough damage',
      text: 'With a limit of 25 rounds, a team that only survives can run out of time. Raise your damage first if a boss keeps outlasting you.',
    },
    {
      heading: 'Change Jewels for each boss',
      text: 'One tap takes all Jewels off, so a new set costs seconds. In quest prep, icon mode shows their shapes and makes them easier to tell apart.',
    },
    {
      heading: 'Fight big bosses before Journey Mode',
      text: 'During [[journey-mode|Journey Mode]], higher bosses stop giving event points.',
    },
    {
      heading: 'Attack one ruin at a time',
      text: 'Leaders and deputies can mark ruins. One mark that everybody follows is worth more than five. The Sand Zone lists attacks by other alliances, so choose the target there.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so point values are missing until we see them in the game. Length and energy are confirmed by an active player.",
});
