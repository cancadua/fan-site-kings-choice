import { defineGuide } from '../event-guide.schema';

export const knightEncounterGuide = defineGuide('Knight Encounter', {
  intro:
    'Mix cocktails like a hand of blackjack and give them to the knight at the inn. Enough Affection wins you a knight who completes an Aura set.',
  rules: [
    {
      heading: 'Mixing',
      points: [
        "Aim for 21 Flavor and don't go over. You can stop from 14.",
        'A Big Cocktail adds 3 to 8. You get 8 free ones a day.',
        'An Exquisite Cocktail adds 1 to 3 and costs 100 Gold.',
      ],
    },
    {
      heading: 'What each score brings',
      text: 'In [[affection|Affection]]:',
      points: ['14–17: 2', '18–19: 3', '20: 5', '21: 10. Over 21: only 1'],
    },
    {
      heading: 'Which knight is waiting',
      text: 'The guest changes every time: Bradamante, Hypatia, Merlin or Rose. Each one unlocks the last Aura level of their own set, so it only pays to finish the set you already collect.',
    },
  ],
  tips: [
    {
      heading: 'Without Gold, mix up to 18',
      text: 'If every value is equally likely, stopping at 18 gives the most: about 3.8 Affection per cocktail. Stopping at 14 gives about 2.6.',
    },
    {
      heading: 'Keep Exquisite for 18 and 19',
      text: "From 18 it can't push you over 21, and the average prize jumps from 3 to 6. From 19 it is still about 5.3.",
    },
    {
      heading: 'Stop at 20',
      text: 'One more Exquisite reaches 21 only one time in three and busts otherwise. On average that is 4 Affection instead of the safe 5.',
    },
    {
      heading: 'Know what free play gives',
      text: 'Eight free mixes a day make about 8 Affection. Reaching 100 takes Gold or packs, so decide on day one whether you go all the way.',
    },
    {
      heading: 'Save for one guest',
      text: "Recruiting half of two knights gives you neither. Skip a guest whose Aura set you don't use, and keep the Gold for the next inn.",
    },
  ],
  source:
    'Rules come from a March 2024 community guide. The averages are our own calculation from those rules. We are still checking the prizes in the game.',
});
