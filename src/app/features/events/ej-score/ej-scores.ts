import { Event } from '../../../core/enums/events';
import masqueradeBall from '../masquerade-ball/masquerade-ball.ej-score.json';
import dragonMaster from '../standard-event/dragon-master/dragon-master.ej-score.json';
import { EjScoreData } from './ej-score';

/** Events with an "EJ Score" tab. Add `EJ_SCORE_TAB` to their tabs too (`extraTabs` in the info of a standard event). */
export const EJ_SCORES: Partial<Record<Event, EjScoreData>> = {
  [Event.DragonMaster]: dragonMaster,
  [Event.MasqueradeBall]: masqueradeBall,
};
