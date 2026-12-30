import { defineGuide } from '../event-guide.schema';

export const snowMountainExplorationGuide = defineGuide(
  'Snow Mountain Exploration',
  {
    intro:
      'Three factions climb the same mountain. You explore for points and fragments, and your faction wins by making the most summons.',
    rules: [
      {
        heading: 'How a climb works',
        points: [
          'Exploring costs stamina and leads to random encounters: points, altar fragments, [[ritual-exp|Ritual EXP]] or astrology skills.',
          'You choose what to do in an encounter and pay with Endurance, Sanity or Satiety.',
          'Astrology skills boost your knights only for a few rounds.',
        ],
      },
      {
        heading: 'At the Bonfire',
        points: [
          'You reach one after every 5 moves and meet players of all three factions there.',
          'Challenging, helping and leaving safely cost torches. They come back once with every visit.',
          'Leaving safely takes 3 minutes. The attributes of the knights decide who wins a challenge.',
          'Satiety comes back with time, or faster when you collect the lights in the mini-game.',
        ],
      },
      {
        heading: 'How your faction scores',
        points: [
          'Altar fragments pay for an [[altar-wish|altar wish]].',
          'Each wish is one summon, and the faction with the most summons wins. It also brings rewards to every member.',
          'You cannot change your faction after you join.',
          'A faction with too much talent closes for new players. One that is far behind gets stronger astrology skills until it catches up.',
        ],
      },
    ],
    tips: [
      {
        heading: 'Never leave a climb open',
        text: "Points from an unfinished climb don't enter the ranking when the event ends. Start your last one early enough to finish it.",
      },
      {
        heading: 'Max out Ritual EXP first',
        text: 'Encounters that give Ritual EXP stop once it is full. From then on, every encounter can bring points, fragments or skills instead.',
      },
      {
        heading: 'Turn every fragment into a wish',
        text: 'Only summons count for the faction. Fragments left in your bag at the end help nobody, so spend them before the last day closes.',
      },
      {
        heading: 'Climb deep once, then skip',
        text: 'Quick climb takes you straight to half of your best progress. One long climb early makes all the later ones shorter.',
      },
      {
        heading: 'Read the faction ranking twice',
        text: "After you join, it shows each faction's players and their total Intellect talents. A big faction with little Intellect may be weaker than it looks.",
      },
      {
        heading: 'Plan the way out',
        text: 'Leaving safely takes 3 minutes and costs torches. Do not spend them all on challenges, and start early enough on your last climb before the end.',
      },
      {
        heading: 'Buy Climbing Sticks ahead',
        text: "Since August 2026 the event's items are sold in the Trial Store, no longer in the Alliance Store. Look there before the event starts.",
      },
    ],
    source:
      "Based on the community wiki and the game's update notes up to December 2026. Length and stamina are confirmed by an active player, point values are still missing.",
  }
);
