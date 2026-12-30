import { goals } from './pages/goals';
import { dailyPlan } from './pages/daily-plan';
import { prestige } from './pages/prestige';
import { whatToSave } from './pages/what-to-save';
import { negotiation } from './pages/negotiation';
import { allianceWork } from './pages/alliance-work';
import { expeditions } from './pages/expeditions';
import { pets } from './pages/pets';
import { ProgressionSection } from './progression.schema';

export const PROGRESSION_PATH = '/progression';

/** One entry per page. The first one is /progression itself, the others /progression/:id. */
export const PROGRESSION_SECTIONS: ProgressionSection[] = [
  goals,
  dailyPlan,
  prestige,
  whatToSave,
  negotiation,
  allianceWork,
  expeditions,
  pets,
];

/** /progression for the first page, /progression/:id for the others. */
export function progressionPath(id: string): string {
  return id === PROGRESSION_SECTIONS[0].id
    ? PROGRESSION_PATH
    : `${PROGRESSION_PATH}/${id}`;
}
