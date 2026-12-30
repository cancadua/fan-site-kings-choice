import { defineGuide } from '../event-guide.schema';

export const scarletBeautyGuide = defineGuide('Scarlet Beauty', {
  intro:
    "Search a castle for monsters and spend Silver Swords to beat them. The best hunters choose their targets, they don't hit everything they find.",
  rules: [
    {
      heading: 'Exploring and attacking',
      points: [
        'You hold up to 40 explorations and get 1 back every 6 minutes.',
        '[[silver-sword|Silver Swords]] pay for attacks. You start with 10 and can hold 20.',
        'A Silver Scabbard gives 3 swords back.',
        'Damage comes from your Lord Power.',
      ],
    },
    {
      heading: 'What a monster pays',
      points: [
        'Most points follow your share of its HP. The last hit adds a kill bonus.',
        'A full kill is worth 230 points at level 1, 735 at level 4 and 2,600 at level 7.',
        'The kill bonus grows from 13% of that total at level 1 to 23% at level 7.',
      ],
    },
    {
      heading: 'The Scarlet Beauty',
      points: [
        'She is level 8. She appears after all players together have dealt enough damage, and stays for 30 minutes.',
        'The final blow brings a bonus to that player and the alliance.',
        'Beating her also gives Talent EXP scrolls.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Count points per sword',
      text: 'A level 1 monster killed in one hit pays 230. A level 2 that needs two hits pays 176 per sword. The higher level is only better if you need fewer swords.',
    },
    {
      heading: 'Finish what others started',
      text: 'Open [[ally-intelligence|Ally Intelligence]] and look for high levels with little HP left. One sword on a dying level 7 brings its 600-point kill bonus.',
    },
    {
      heading: 'Leave when the price doubles',
      text: 'Hitting the same target gets more expensive, about 2 swords after four attacks. Move on then, even from the Scarlet Beauty.',
    },
    {
      heading: 'Buy Lord Power for a reason',
      text: 'Each boost adds 5% for 20 Gold. It pays off when it turns a two-hit monster into a one-hit one, because that doubles your points per sword.',
    },
    {
      heading: 'Use torches before Gold',
      text: "An Explorer's Torch gives 10 explorations for 300 Alliance Coins. The same 10 cost 100 Gold. The Alliance Store sells them without a daily limit.",
    },
    {
      heading: 'Share finds quickly',
      text: "Shared monsters now disappear after 90 minutes, not 3 hours. Filter by level and tell your alliance when you can't finish one.",
    },
    {
      heading: 'Always free the captives',
      text: 'It costs no swords, and they stop appearing once all are saved. After the Scarlet Beauty falls, new ones can appear.',
    },
  ],
  source:
    "Points and prices come from a March 2024 community guide and the community wiki, changes from the game's update notes up to December 2026. We are still checking them in the game.",
});
