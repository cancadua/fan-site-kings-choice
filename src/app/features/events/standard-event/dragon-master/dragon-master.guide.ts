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
      ],
    },
  ],
  tips: [
    {
      heading: 'Rush to stage 5',
      text: 'Double stamina exploration opens there. It used to open at stage 8, so older advice puts it too late.',
    },
    {
      heading: 'Combine stones of one kind',
      text: 'Matching Magic Stones keep their type when they level up. Collect for the dragon you actually use.',
    },
    {
      heading: 'Set Auto Compose first',
      text: "It has preferences. Set them before the first run, so it doesn't use up what you wanted to keep.",
    },
    {
      heading: 'Forget old shield builds',
      text: 'Since June 2026, Patron stones give weaker shields, while gold and red eggs are stronger. Guides written before that no longer fit.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so limits and point values are missing until we see them in the game.",
});
