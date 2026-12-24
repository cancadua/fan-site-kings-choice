import { Event } from '../../../../core/enums/events';
import dragonMaster from '../dragon-master/dragon-master.ej-score.json';
import { StandardEvent } from '../standard-infos';
import { EjScoreData } from './ej-score';

/** Events with an "EJ Score" tab. Add `EJ_SCORE_TAB` to `extraTabs` of their info too. */
export const EJ_SCORES: Partial<Record<StandardEvent, EjScoreData>> = {
  [Event.DragonMaster]: dragonMaster,
};
