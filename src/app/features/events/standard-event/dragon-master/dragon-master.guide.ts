import { defineShortGuide } from '../event-guide.schema';

export const dragonMasterGuide = defineShortGuide('Dragon Master', {
  intro:
    'Hatch and combine dragon eggs, equip the dragons with Magic Stones and explore caves with friends.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'There are Flame, Frost, Mistral, Mountain and Thunder dragons.',
        'Exploring can now drop a gold egg, but rarely.',
        'Allies can help you purify, so ask in the alliance.',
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
  ],
  tips: [
    {
      heading: 'Rush to stage 5',
      text: 'Double stamina exploration opens there. It used to open at stage 8, so advice from before March 2026 puts it too late.',
    },
    {
      heading: 'Combine stones of one kind',
      text: 'Matching Magic Stones keep their type when they level up. Collect for the dragon you actually use.',
    },
    {
      heading: 'Set Auto Compose first',
      text: "It has preferences. Set them before the first run, so it doesn't use up what you wanted to keep. You can place red eggs and Magic Stones in pet exploration events, so save a few for them.",
    },
    {
      heading: 'Forget old shield builds',
      text: 'Since May 2026 Patron stones give weaker shields and the purple and lower ones are gone. Gold and red eggs became stronger. Older guides no longer fit.',
    },
  ],
  source:
    "Energy and the EJ Score tab are checked in the game (December 2026). The rest comes from the game's update notes, and points for the event itself are still missing.",
});
