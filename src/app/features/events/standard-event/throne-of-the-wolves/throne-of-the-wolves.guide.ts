import { defineShortGuide } from '../event-guide.schema';

export const throneOfTheWolvesGuide = defineShortGuide('Throne of the Wolves', {
  intro:
    'Lords hunt the Lupine King together. Beat him and you may take his place, and then everyone hunts you.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'Stamina caps at 64. It was 60 before May 2026.',
        'The Lupine King can turn other lords into werewolves. You get a message when it happens to you.',
        'A pet with this [[bloodline|bloodline]] gives 8, 16 or 24 Drumsticks once a day. It needs Physique and Liveliness.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Trust the preview',
      text: "The challenge screen shows the damage to expect, with the whole team's attack and Wolfsbane included. If it isn't enough, add Wolfsbane before you spend stamina.",
    },
    {
      heading: 'Practice on your own server',
      text: 'In the cross-server round, lords from one server can fight practice battles against each other. Test your team there first.',
    },
    {
      heading: 'Follow the transformations',
      text: 'The records show who became Lupine King and when. That tells you who has the strength to do it again.',
    },
  ],
  source:
    'Rules, length and stamina are confirmed by an active player (December 2026). Point values are still missing.',
});
