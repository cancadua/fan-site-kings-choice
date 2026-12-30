import { defineGuide } from '../event-guide.schema';

export const emperorsJourneyGuide = defineGuide("Emperor's Journey", {
  intro:
    'A four-week season made of other events. You collect Journey Points in them, pass each phase and play for the Emperor or King title.',
  rules: [
    {
      heading: 'How the season works',
      points: [
        'There are 4 phases of one week each, every phase with its own rewards and a Duke title.',
        'The Emperor title is for the whole season. King is our short name for the Commander title.',
        'The events inside a phase are not fixed, they change between seasons.',
        'In the game the phase title is called Grand General. In Negotiation and on Dragon Island it counts the same as Duke.',
      ],
    },
    {
      heading: 'Moving on to the next phase',
      points: [
        'You need at least 9,000 Journey Points in the current phase.',
        'It is a fixed bar, not a ranking: everyone who reaches it moves on.',
      ],
    },
    {
      heading: 'What Journey Mode does',
      points: [
        'You earn 10% more Journey Points.',
        'The event you are playing stops giving you its own points.',
        'You cannot turn it off again.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Pass 9,000 in one event',
      text: 'One event can be enough: in Dragon Master the first 100 Exploration Energy already bring 10,400 Journey Points. Its EJ Score tab counts the rest.',
    },
    {
      heading: 'Pick one event for rank',
      text: 'The list of events is different every time. Check it when a phase opens, save your items for the event you play best and treat the rest as a source of Journey Points.',
    },
    {
      heading: 'Skipping the rank? Switch at once',
      text: 'If you want nothing from the event itself, turn on [[journey-mode|Journey Mode]] right away.',
    },
    {
      heading: 'Playing for rank? Switch last',
      text: 'The bonus covers only what you earn later: another 2,000 Journey Points bring just 200 extra. Reach the reward or rank you want first, because there is no way back.',
    },
    {
      heading: "Don't count on a frozen rank",
      text: 'Your event score stops, but other players keep scoring. If an attack takes points from you, you can win back only what you had when you switched.',
    },
    {
      heading: 'Beat strong bosses before you switch',
      text: 'In Mysterious Desert, higher bosses give no event points once Journey Mode is on.',
    },
    {
      heading: 'Pick your decoration yourself',
      text: "A title can come with several sets. If you don't choose within 72 hours, the game takes the newest one.",
    },
  ],
  source:
    "Phases, the 9,000 bar and Journey Mode are confirmed by an active player (December 2026). The 72-hour choice comes from the game's update notes.",
});
