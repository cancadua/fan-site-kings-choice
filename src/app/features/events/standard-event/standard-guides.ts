import { Event } from '../../../core/enums/events';
import { EventGuide } from './event-guide.schema';
import { StandardEvent } from './standard-infos';
import { warOfTheLionsGuide } from './war-of-the-lions/war-of-the-lions.guide';
import { snowMountainExplorationGuide } from './snow-mountain-exploration/snow-mountain-exploration.guide';
import { scarletBeautyGuide } from './scarlet-beauty/scarlet-beauty.guide';
import { knightEncounterGuide } from './knight-encounter/knight-encounter.guide';
import { petFarmGuide } from './pet-farm/pet-farm.guide';
import { dragonIslandTreasureHuntGuide } from './dragon-island-treasure-hunt/dragon-island-treasure-hunt.guide';
import { emperorsJourneyGuide } from './emperors-journey/emperors-journey.guide';
import { allianceChessboardGuide } from './alliance-chessboard/alliance-chessboard.guide';
import { throneOfTheWolvesGuide } from './throne-of-the-wolves/throne-of-the-wolves.guide';
import { mysteriousDesertGuide } from './mysterious-desert/mysterious-desert.guide';
import { dragonMasterGuide } from './dragon-master/dragon-master.guide';
import { shadowOfTheWarrenGuide } from './shadow-of-the-warren/shadow-of-the-warren.guide';
import { warForTheCrownGuide } from './war-for-the-crown/war-for-the-crown.guide';
import { magicTowerGuide } from './magic-tower/magic-tower.guide';
import { cityOfSerenadesGuide } from './city-of-serenades/city-of-serenades.guide';
import { clashOfGloryGuide } from './clash-of-glory/clash-of-glory.guide';
import { battleOfRuinsGuide } from './battle-of-ruins/battle-of-ruins.guide';
import { royalWarGuide } from './royal-war/royal-war.guide';
import { clashOfChariotsGuide } from './clash-of-chariots/clash-of-chariots.guide';
import { royalMineGuide } from './royal-mine/royal-mine.guide';
import { royalEncountersGuide } from './royal-encounters/royal-encounters.guide';

/** Guide texts. Kept apart from the infos so they load only with the event pages. */
export const STANDARD_GUIDES: Record<StandardEvent, EventGuide> = {
  [Event.WarOfTheLions]: warOfTheLionsGuide,
  [Event.SnowMountainExploration]: snowMountainExplorationGuide,
  [Event.ScarletBeauty]: scarletBeautyGuide,
  [Event.KnightEncounter]: knightEncounterGuide,
  [Event.PetFarm]: petFarmGuide,
  [Event.DragonIslandTreasureHunt]: dragonIslandTreasureHuntGuide,
  [Event.EmperorsJourney]: emperorsJourneyGuide,
  [Event.AllianceChessboard]: allianceChessboardGuide,
  [Event.ThroneOfTheWolves]: throneOfTheWolvesGuide,
  [Event.MysteriousDesert]: mysteriousDesertGuide,
  [Event.DragonMaster]: dragonMasterGuide,
  [Event.ShadowOfTheWarren]: shadowOfTheWarrenGuide,
  [Event.WarForTheCrown]: warForTheCrownGuide,
  [Event.MagicTower]: magicTowerGuide,
  [Event.CityOfSerenades]: cityOfSerenadesGuide,
  [Event.ClashOfGlory]: clashOfGloryGuide,
  [Event.BattleOfRuins]: battleOfRuinsGuide,
  [Event.RoyalWar]: royalWarGuide,
  [Event.ClashOfChariots]: clashOfChariotsGuide,
  [Event.RoyalMine]: royalMineGuide,
  [Event.RoyalEncounters]: royalEncountersGuide,
};
