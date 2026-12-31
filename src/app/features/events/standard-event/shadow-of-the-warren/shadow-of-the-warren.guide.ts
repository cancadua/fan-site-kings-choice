import { defineGuide } from '../event-guide.schema';

export const shadowOfTheWarrenGuide = defineGuide('Shadow of the Warren', {
  intro:
    'Your alliance frees villages from goblins, one after another, until the path to the warren is open. There you fight other alliances for tiles and crystals.',
  rules: [
    {
      heading: 'The forest',
      points: [
        'The whole alliance shares one map. Free the villages next to yours to clear the mist and get closer to the warren.',
        'A freed village keeps growing, and that brings points and [[prosperity|Prosperity]]. In danger it stops growing, and with too many goblins you lose it.',
        'New goblins come from the monster points. The forest entrance is never attacked.',
        'Freeing a village next to ruins removes the mist there for good.',
      ],
    },
    {
      heading: 'Attacks',
      points: [
        'Looking for goblins is free. Every hit costs 1 Stamina.',
        'You start with 60 Stamina, the bar holds 80, and an empty one is full after 4 hours.',
        'Your strength comes from the level and Charisma of your knights. It also grows while you play: the first level up takes 10 hits.',
        'Silver Daggers drop from better goblins and hit without Stamina.',
      ],
    },
    {
      heading: 'The warren',
      points: [
        'All alliances that got there share one map. Only here you earn alliance points.',
        'Taking a tile costs warren stamina, which you get from goblins and from the people marked with "!" in the forest.',
        'Tiles you hold bring points and population again and again.',
        'Crystals appear every few hours. You must hold the tile for 3 minutes to dig one out.',
      ],
    },
  ],
  tips: [
    {
      heading: 'Race to the warren',
      text: 'Goblins are weakest at the start, and they get more health as you go on. The first alliance inside also collects from its tiles longer than anyone else.',
    },
    {
      heading: 'Then stop expanding',
      text: 'Once the warren is open, clear the villages you already have. New ones stretch your defense, and a village in danger stops growing.',
    },
    {
      heading: 'Pick goblins that fit your damage',
      text: 'Take the ones you beat in one or two full hits. If half of a hit would be wasted, dodge and leave the goblin to an ally with a better number.',
    },
    {
      heading: 'Finish with a dagger',
      text: 'When a goblin survives with very little health, use a Silver Dagger and keep the Stamina for a full hit.',
    },
    {
      heading: 'Hit the leaders first',
      text: 'A defeated goblin leader makes your next attacks stronger. If it has a shield, kill the goblins around it first, because the shield disappears with them.',
    },
    {
      heading: 'Keep warren stamina for crystals',
      text: 'A crystal often changes hands several times in those 3 minutes. If you spend everything on the first try, you cannot take it back.',
    },
    {
      heading: 'Collect every "!" in the forest',
      text: 'They keep appearing where there is no mist and give event points and warren stamina for free.',
    },
    {
      heading: 'Check your pets before it starts',
      text: 'The event has its own pet [[bloodline|bloodline]]. Find out whether you own one before the first day.',
    },
  ],
  source:
    "Put together from two player video guides (The Queen's Choice, November 2025, and Aeneas Calyx, March 2025) and the game's update notes. Length and energy are confirmed by an active player. Point values are still missing.",
});
