import { defineGuide } from '../event-guide.schema';

export const petFarmGuide = defineGuide('Pet Farm', {
  intro:
    "Send pets to drag crops to your warehouse, from your own manor or from someone else's. The better trained the pet, the faster the harvest.",
  rules: [
    {
      heading: 'Crops and points',
      points: [
        'Each manor grows 5 random crops. A crop nobody takes is replaced after 2 hours.',
        'From level 1 to 6 they pay 200, 300, 400, 600, 900 and 1,200 points, plus a bonus for your trainer level.',
      ],
    },
    {
      heading: 'Every crop needs two traits',
      points: [
        'Intelligence: Watermelon, Strawberry, Hami Melon, Blackberry',
        'Physique: Watermelon, Pineapple, Tomato, Cabbage',
        'Liveliness: Strawberry, Pineapple, Potato, Carrot',
        'Obedience: Hami Melon, Tomato, Potato, Broccoli',
      ],
      note: 'Friendliness covers the rest: Blackberry, Cabbage, Carrot and Broccoli.',
    },
  ],
  tips: [
    {
      heading: 'Four specialists are enough',
      text: 'There are ten crops, one for each pair of traits. Train four pets in four different traits and at least one of them fits every crop. Add the fifth trait later.',
    },
    {
      heading: 'Add one all-rounder',
      text: 'Raise all five traits on one more pet. It covers you when a fight starts while your specialists are busy.',
    },
    {
      heading: 'Train before you send',
      text: 'Training does nothing for a pet that is already dragging a crop. Use new Ability and Trait Fruits first, then send it.',
    },
    {
      heading: 'Go for level 5 and 6',
      text: 'One level 6 crop pays as much as six of level 1. Take level 4 only when nothing better is in reach.',
    },
    {
      heading: 'Give up some fights',
      text: 'A contest over one crop can cost more than the crop is worth. Compare it with the next free level 5 before you add anything.',
    },
    {
      heading: 'Watch the clock at the end',
      text: 'Near the end of the day, choose crops your pet can still bring home, whatever their level.',
    },
  ],
  source:
    "Points and crops come from a 2025 player guide, changes from the game's update notes up to December 2026. We are still checking them in the game.",
});
