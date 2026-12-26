import { defineShortGuide } from '../event-guide.schema';

export const battleOfRuinsGuide = defineShortGuide('Battle of Ruins', {
  intro:
    'Alliances from several servers send knights to take ruins and hold them.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'The event is played for a Duke title for one player and Viscount titles for a whole alliance.',
        'Two maps exist, for 6 and for 12 alliances.',
        'March lines can be shown in alliance colors.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Finish the daily paperwork',
      text: "Recruit Orders and Battle Merit are settled around the end of each day's round. Leaders should set a daily reminder.",
    },
    {
      heading: 'Turn on alliance colors',
      text: 'With colored march lines you can see an attack forming before it arrives.',
    },
    {
      heading: 'Count your neighbors',
      text: 'With 12 alliances there are more borders to guard. Agree on a truce with at least one of them on the first day.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so point values are missing until we see them in the game. The length is confirmed by an active player.",
});
