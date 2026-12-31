import { defineGuide } from '../event-guide.schema';

export const dragonMasterGuide = defineGuide('Dragon Master', {
  intro:
    'Merge dragon eggs, equip five dragons with Magic Stones and take them through as many stages as you can.',
  rules: [
    {
      heading: 'Stages',
      points: [
        'A stage has three levels. Beat the dragon masters of a level and a portal to the next one opens.',
        'Challenging a dragon master costs no Energy, so you can try as often as you like.',
        'In every new stage the eggs you find have one star more.',
        'When you leave a level, what is left on the board turns into [[magic-dust|Magic Dust]].',
      ],
    },
    {
      heading: 'Dragons',
      points: [
        'Send one of each: Flame, Frost, Mistral, Mountain and Thunder.',
        'A dragon is as strong as its knight (attributes and talents), its stars and its Magic Stones.',
        'Any two eggs with the same stars can be merged. The same kind keeps its kind, two different ones give one of the two at random.',
        'Matching Magic Stones keep their kind too. Exploring can also drop a gold egg, but rarely.',
      ],
    },
    {
      heading: 'Exploration Energy',
      points: [
        'You start the day with 60 and get 10 more every 30 minutes, 23 times. That is 290 a day.',
        'Up to 5 refills for Gold and 3 from a pet add 80 a day.',
        'Every energy item adds 10, with no limit.',
      ],
    },
    {
      heading: 'Dragon Mountain',
      points: [
        'Necklaces let you take a place there. You can hold three, one in each section.',
        'A place gives Magic Dust over time, more in the higher sections and more when your alliance controls the section.',
        'You keep a place for 90 minutes at most.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Save dust until stage 4',
      text: 'The first three stages are easy enough with Energy alone. Later, spend dust on the first level of a new stage, where the new eggs are still few.',
    },
    {
      heading: 'Try the dragon masters often',
      text: 'It is free, so check after every 10 Energy or so. Often you can beat several in a row and move on earlier.',
    },
    {
      heading: 'Reach stage 5',
      text: 'There you can explore for double Energy, and eggs and stones merge by themselves. Set the preferences first, so nothing you want to keep is used up.',
    },
    {
      heading: 'Empty the board before a portal',
      text: 'Merge, equip and finish the open events first. The safe slot carries one egg to the next level, but it is not worth it between stages: eggs there have more stars.',
    },
    {
      heading: 'Give the pet your best stone',
      text: 'Take it off the dragon, put it into the pet exploration and equip it again after that. It may go up in quality, and stones stay with you for all stages while eggs are replaced.',
    },
    {
      heading: 'Clear the space around spiders',
      text: 'If you lose to a spider or its cave runs out of time, webs lock the tiles next to it for 6 moves. Move your items away before you try.',
    },
    {
      heading: 'Return to the mountain after 90 minutes',
      text: 'When your time is over, the same place is easy to take back. If you keep losing it, choose a lower one that you hold longer.',
    },
    {
      heading: 'Forget old shield builds',
      text: 'Since May 2026 Patron stones give weaker shields and the purple and lower ones are gone. Gold and red eggs became stronger. Older guides no longer fit.',
    },
  ],
  source:
    "Energy and the EJ Score tab are checked in the game (December 2026). The rest comes from a player video guide (The Queen's Choice, December 2025) and the game's update notes. Points for the event itself are still missing.",
});
