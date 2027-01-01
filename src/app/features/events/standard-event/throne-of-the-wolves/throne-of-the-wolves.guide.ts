import { defineGuide } from '../event-guide.schema';

export const throneOfTheWolvesGuide = defineGuide('Throne of the Wolves', {
  intro:
    'Play cards to get stronger, then hunt the Lupine King. Land the last hit and you take his place, and then everyone hunts you.',
  rules: [
    {
      heading: 'Cards and stages',
      points: [
        'You see three cards from the pool of the stage. When the pool is empty, the stage boss appears. It usually takes two hits.',
        'Two matching cards can be merged for 1 Drumstick into a better one.',
        'Any two monsters can be merged again into a golden card. Beat it in two hits and you skip to the next stage.',
        'As a werewolf you go straight to the next stage.',
      ],
    },
    {
      heading: 'Your team',
      points: [
        'Your five strongest knights fight. Their talents decide HP and attack.',
        'The fight goes on pair by pair until one side has nobody left. If both fall together, the attacker wins.',
        'Drumsticks cap at 64, it was 60 before March 2026. An empty bar is full after 4 hours.',
        'A pet with this [[bloodline|bloodline]] gives 8, 16 or 24 Drumsticks once a day. It needs Physique and Liveliness.',
      ],
    },
    {
      heading: 'The Lupine King',
      points: [
        'You attack him with tears. They are cards you win from bandits and werewolves, and you can carry 12.',
        'Wolfsbane is a card too: the more you carry, the more damage you deal. You lose a part of it every time a king falls.',
        'The king chooses three lords as werewolves. The longer he lives, up to a full hour, the more points all of them get.',
        'Werewolves cannot attack the king.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Merge every golden horn',
      text: 'Two golden horns merged into one card make a knight hit harder for the rest of the event. So leave the first one lying until a second comes. A mirror card copies another card: use it on a horn.',
    },
    {
      heading: 'Move on when the horns are gone',
      text: 'Later stages pay more. Once all horns of a stage are merged, use a golden monster to skip the rest of it.',
    },
    {
      heading: 'Look at the pairs before a fight',
      text: 'Tap the card first and arrange your knights: the strongest against the strongest enemy, the others against someone weaker. A bad order loses fights you should win.',
    },
    {
      heading: 'Know your number',
      text: 'Your damage times 12 tears is the most you can take from the king. Save all 12 and strike when his HP drops below that number.',
    },
    {
      heading: 'As king or werewolf, stand still',
      text: 'You do not get lost HP back. Play a few cards for the shield and the rewards, then stop, because time alive brings the points.',
    },
    {
      heading: 'Save refresh scrolls for the wolf',
      text: 'Many cards are useless or dangerous for a werewolf. A refresh gives you another one without a fight.',
    },
    {
      heading: 'See what is left in the pool',
      text: 'The "!" near the end of a stage shows the remaining cards. If no second horn is coming, take the one you kept.',
    },
    {
      heading: 'Practice on your own server',
      text: 'In the cross-server round, lords from one server can fight practice battles. Test your team there first.',
    },
  ],
  source:
    "Put together from a player video guide (The Queen's Choice, November 2025) and the game's update notes. Length and Drumsticks are confirmed by an active player (December 2026). Point values are still missing.",
});
