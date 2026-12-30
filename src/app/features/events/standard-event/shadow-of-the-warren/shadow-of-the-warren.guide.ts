import { defineShortGuide } from '../event-guide.schema';

export const shadowOfTheWarrenGuide = defineShortGuide('Shadow of the Warren', {
  intro:
    'First you and your allies drive monsters out of a village. Then you go down into the warrens they came from.',
  rules: [
    {
      heading: 'Good to know',
      points: [
        'Crystals in the warrens are mined while you explore.',
        'Quick battles need less stamina since June 2026.',
        'The bar holds 80 Stamina and an empty one is full after 4 hours.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Check your pets before it starts',
      text: 'The event has its own pet [[bloodline|bloodline]]. Find out whether you own one before the first day.',
    },
    {
      heading: 'Let quick battles do the easy part',
      text: 'Now that they need less stamina, use them for fights you win anyway and keep your attention for the hard ones.',
    },
  ],
  source:
    "Based on the game's update notes up to December 2026. There is no full player guide we could check, so point values are missing until we see them in the game. Length and energy are confirmed by an active player.",
});
