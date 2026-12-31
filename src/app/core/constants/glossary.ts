import { Event } from '../enums/events';

export interface GlossaryEntry {
  term: string;
  definition: string;
  /** Event whose guide explains the term; search results link there. */
  event: Event;
}

/**
 * Game terms explained in a popover wherever a guide marks them with
 * <app-term key="…">. Definitions only restate what the guides already say.
 */
export const GLOSSARY = {
  'voyagers-coins': {
    term: "Voyager's Coins",
    definition:
      'The Uncharted Waters currency. You start with an amount based on your title level and grow it by trading; it counts towards achievements and ranking rewards.',
    event: Event.UnchartedWaters,
  },
  stamina: {
    term: 'Stamina',
    definition:
      'Spent on exploring: each exploration costs 1. It caps at 28 (+4 every 30 min) in Reap What You Sow and at 40 (+1 every 6 min) in School of Athens; refills above the cap are wasted.',
    event: Event.ReapWhatYouSow,
  },
  'total-talents': {
    term: 'Total Talents',
    definition:
      "The sum of a knight's talents. In Reap What You Sow it is the only stat that counts, both for delegation EXP and for crop battles.",
    event: Event.ReapWhatYouSow,
  },
  'exploration-level': {
    term: 'Exploration Level',
    definition:
      'Raises the chance of higher-rarity crops. It grows by exploring and by delegating up to 4 knights (up to +20% EXP).',
    event: Event.ReapWhatYouSow,
  },
  'alliance-goals': {
    term: 'Alliance Goals',
    definition:
      "Shared targets the whole alliance completes during Struggle for Supremacy. Leaders can see each member's contribution.",
    event: Event.StruggleForSupremacy,
  },
  'individual-milestones': {
    term: 'Individual Milestones',
    definition:
      'Personal progress rewards in Struggle for Supremacy, earned alongside the alliance results.',
    event: Event.StruggleForSupremacy,
  },
  'stage-rankings': {
    term: 'Stage Rankings',
    definition:
      'Rankings for the separate events that make up the 4-week Struggle for Supremacy season.',
    event: Event.StruggleForSupremacy,
  },
  'peak-ranking': {
    term: 'Peak Ranking',
    definition:
      'The overall individual ranking of the whole Struggle for Supremacy season. Usually only a few strong players should chase it.',
    event: Event.StruggleForSupremacy,
  },
  certificates: {
    term: 'Certificates',
    definition:
      'Count towards your team ranking in School of Athens. You earn them by reaching Floor 3 and defeating players, and lose them when someone defeats you.',
    event: Event.SchoolOfAthens,
  },
  'debate-score': {
    term: 'Debate Score',
    definition:
      'Your attack strength in School of Athens, based on total Knight Power. Gold can raise it until the end of the day.',
    event: Event.SchoolOfAthens,
  },
  energy: {
    term: 'Energy',
    definition:
      'Spent to place NPCs in Siege of the Undead: 100 per NPC. It comes back every 30 minutes, 330 at most with the best knights, up to 1,680.',
    event: Event.SiegeOfTheUndead,
  },
  funds: {
    term: 'Funds',
    definition:
      'The Realm Revival event currency: villages produce it, investments cost it and raids steal it. It is not your main-game Gold.',
    event: Event.RealmRevival,
  },
  leadership: {
    term: 'Leadership',
    definition:
      'A knight attribute that raises HP and battle stats in Realm Revival.',
    event: Event.RealmRevival,
  },
  technique: {
    term: 'Technique',
    definition:
      'The fan icon on a mask in the Masquerade Ball: how much Popularity the wearer takes from an opponent with each hit.',
    event: Event.MasqueradeBall,
  },
  popularity: {
    term: 'Popularity',
    definition:
      'The flame icon on a mask in the Masquerade Ball: how much the wearer can lose before leaving the dance floor.',
    event: Event.MasqueradeBall,
  },
  anxiety: {
    term: 'Anxiety',
    definition:
      'A Masquerade Ball debuff: the dancer loses extra Popularity with every hit taken, up to a stack limit.',
    event: Event.MasqueradeBall,
  },
  'war-bugle': {
    term: 'War Bugle',
    definition:
      'Pays for one attack in the Fortress War of War of the Lions. You hold up to 20 and get 1 every 12 minutes, so a full stock wastes refills after 4 hours.',
    event: Event.WarOfTheLions,
  },
  'rally-horn': {
    term: 'Rally Horn',
    definition:
      'Marks the enemy fortress your server should attack in War of the Lions. Hits on it bring 15% more points.',
    event: Event.WarOfTheLions,
  },
  vanguard: {
    term: 'Vanguard',
    definition:
      "The lord who places your server's Rally Horn in War of the Lions. It starts with the strongest attacker and can pass to another of the day's top 10.",
    event: Event.WarOfTheLions,
  },
  'ritual-exp': {
    term: 'Ritual EXP',
    definition:
      'Collected on a climb in Snow Mountain Exploration. It raises attributes or adds other bonuses, and stops appearing once it is full.',
    event: Event.SnowMountainExploration,
  },
  'altar-wish': {
    term: 'Altar wish',
    definition:
      'Bought with altar fragments in Snow Mountain Exploration. One wish is one summon for your faction.',
    event: Event.SnowMountainExploration,
  },
  'silver-sword': {
    term: 'Silver Sword',
    definition:
      'Pays for attacks in Scarlet Beauty. You hold up to 20, and hitting the same monster again and again costs more of them.',
    event: Event.ScarletBeauty,
  },
  'ally-intelligence': {
    term: 'Ally Intelligence',
    definition:
      'The list of monsters your allies found in Scarlet Beauty but did not finish. You can filter it by level.',
    event: Event.ScarletBeauty,
  },
  affection: {
    term: 'Affection',
    definition:
      'What cocktails give in Knight Encounter. At 100 you have everything needed to recruit the guest.',
    event: Event.KnightEncounter,
  },
  bloodline: {
    term: 'Bloodline',
    definition:
      'A pet trait that helps in one event or daily activity. It needs two abilities: 60 in both for Pure, 75 for Royal, 90 for Legendary. The pet must be your companion.',
    event: Event.DragonIslandTreasureHunt,
  },
  'journey-mode': {
    term: 'Journey Mode',
    definition:
      "A one-way switch in Emperor's Journey: 10% more Journey Points, but the event you are playing stops giving its own points.",
    event: Event.EmperorsJourney,
  },
  'occupation-points': {
    term: 'Occupation points',
    definition:
      'What an alliance gets in Battle of Ruins for the ruins it holds when the round ends. They set the place on the map that day and drop to zero when the Alliance Base falls.',
    event: Event.BattleOfRuins,
  },
  'battle-merits': {
    term: 'Battle Merits',
    definition:
      'Earned in Battle of Ruins from ruins you hold and from soldiers lost in fights, on both sides. They break ties in the rankings.',
    event: Event.BattleOfRuins,
  },
  prosperity: {
    term: 'Prosperity',
    definition:
      'A level your alliance shares in Shadow of the Warren. It grows with freed villages and raises your event points: 1% at level 1, 5% at level 5.',
    event: Event.ShadowOfTheWarren,
  },
  'magic-dust': {
    term: 'Magic Dust',
    definition:
      'Raises dragons and Magic Stones in Dragon Master. It comes from items left on the board when you change the level and from Dragon Mountain.',
    event: Event.DragonMaster,
  },
  emblem: {
    term: 'Emblem',
    definition:
      'Found in chests in Royal Mine. Emblems raise attack or HP, some when you attack and some when you are attacked.',
    event: Event.RoyalMine,
  },
  'soul-of-glory': {
    term: 'Soul of Glory',
    definition:
      'Sometimes left by fallen soldiers in War for the Crown. It makes your troops stronger or hurts enemies in an area.',
    event: Event.WarForTheCrown,
  },
  clues: {
    term: 'Clues',
    definition:
      'The stamina of Mystery Murder. One Clue takes one layer off a tile. You hold up to 100 and they come back over time.',
    event: Event.MysteryMurder,
  },
  'investigation-funds': {
    term: 'Investigation Funds',
    definition:
      'The money of Mystery Murder, from coin tiles and criminals. You spend it on buffs in the Detective Store.',
    event: Event.MysteryMurder,
  },
} as const satisfies Record<string, GlossaryEntry>;

export type GlossaryKey = keyof typeof GLOSSARY;
