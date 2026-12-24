import { Event } from '../../../core/enums/events';
import { EventInfo } from './event-guide.schema';
import { warOfTheLionsInfo } from './war-of-the-lions/war-of-the-lions.info';
import { snowMountainExplorationInfo } from './snow-mountain-exploration/snow-mountain-exploration.info';
import { scarletBeautyInfo } from './scarlet-beauty/scarlet-beauty.info';
import { knightEncounterInfo } from './knight-encounter/knight-encounter.info';
import { petFarmInfo } from './pet-farm/pet-farm.info';
import { dragonIslandTreasureHuntInfo } from './dragon-island-treasure-hunt/dragon-island-treasure-hunt.info';
import { emperorsJourneyInfo } from './emperors-journey/emperors-journey.info';
import { allianceChessboardInfo } from './alliance-chessboard/alliance-chessboard.info';
import { throneOfTheWolvesInfo } from './throne-of-the-wolves/throne-of-the-wolves.info';
import { mysteriousDesertInfo } from './mysterious-desert/mysterious-desert.info';
import { dragonMasterInfo } from './dragon-master/dragon-master.info';
import { shadowOfTheWarrenInfo } from './shadow-of-the-warren/shadow-of-the-warren.info';
import { warForTheCrownInfo } from './war-for-the-crown/war-for-the-crown.info';
import { magicTowerInfo } from './magic-tower/magic-tower.info';
import { cityOfSerenadesInfo } from './city-of-serenades/city-of-serenades.info';
import { clashOfGloryInfo } from './clash-of-glory/clash-of-glory.info';
import { battleOfRuinsInfo } from './battle-of-ruins/battle-of-ruins.info';
import { royalWarInfo } from './royal-war/royal-war.info';
import { clashOfChariotsInfo } from './clash-of-chariots/clash-of-chariots.info';
import { royalMineInfo } from './royal-mine/royal-mine.info';
import { royalEncountersInfo } from './royal-encounters/royal-encounters.info';

/** Events built from the shared template, in the order the site lists them. */
export const STANDARD_INFOS = {
  [Event.WarOfTheLions]: warOfTheLionsInfo,
  [Event.SnowMountainExploration]: snowMountainExplorationInfo,
  [Event.ScarletBeauty]: scarletBeautyInfo,
  [Event.KnightEncounter]: knightEncounterInfo,
  [Event.PetFarm]: petFarmInfo,
  [Event.DragonIslandTreasureHunt]: dragonIslandTreasureHuntInfo,
  [Event.EmperorsJourney]: emperorsJourneyInfo,
  [Event.AllianceChessboard]: allianceChessboardInfo,
  [Event.ThroneOfTheWolves]: throneOfTheWolvesInfo,
  [Event.MysteriousDesert]: mysteriousDesertInfo,
  [Event.DragonMaster]: dragonMasterInfo,
  [Event.ShadowOfTheWarren]: shadowOfTheWarrenInfo,
  [Event.WarForTheCrown]: warForTheCrownInfo,
  [Event.MagicTower]: magicTowerInfo,
  [Event.CityOfSerenades]: cityOfSerenadesInfo,
  [Event.ClashOfGlory]: clashOfGloryInfo,
  [Event.BattleOfRuins]: battleOfRuinsInfo,
  [Event.RoyalWar]: royalWarInfo,
  [Event.ClashOfChariots]: clashOfChariotsInfo,
  [Event.RoyalMine]: royalMineInfo,
  [Event.RoyalEncounters]: royalEncountersInfo,
} satisfies Partial<Record<Event, EventInfo>>;

export type StandardEvent = keyof typeof STANDARD_INFOS;

/** One value per standard event, e.g. its SEO texts or its tabs. */
export function forStandardEvents<T>(
  pick: (info: EventInfo) => T
): Record<StandardEvent, T> {
  return Object.fromEntries(
    Object.entries(STANDARD_INFOS).map(([event, info]) => [event, pick(info)])
  ) as Record<StandardEvent, T>;
}

const SHORT_GUIDES: ReadonlySet<Event> = new Set(
  Object.values<EventInfo>(STANDARD_INFOS)
    .filter((info) => info.short)
    .map((info) => info.nav.id)
);

export const isShortGuide = (event: Event): boolean => SHORT_GUIDES.has(event);
