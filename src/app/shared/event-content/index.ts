import { ContentSectionComponent } from './content-section.component';
import {
  ContentStepsComponent,
  ContentStepComponent,
} from './content-steps.component';
import { ContentTextComponent } from './content-text.component';
import { ContentNoteComponent } from './content-note.component';
import { ContentListComponent } from './content-list.component';
import { ContentChecklistComponent } from './content-checklist.component';
import { ContentTableComponent } from './content-table.component';
import { ContentFigureComponent } from './content-figure.component';
import { ContentTermComponent } from './content-term.component';
import { RichTextComponent } from './rich-text.component';

export { ContentSectionComponent } from './content-section.component';
export {
  ContentStepsComponent,
  ContentStepComponent,
} from './content-steps.component';
export { ContentTextComponent } from './content-text.component';
export { ContentNoteComponent } from './content-note.component';
export { ContentListComponent } from './content-list.component';
export {
  type ContentChecklist,
  ContentChecklistComponent,
} from './content-checklist.component';
export {
  type ContentTable,
  ContentTableComponent,
} from './content-table.component';
export {
  type ContentFigure,
  ContentFigureComponent,
} from './content-figure.component';
export { ContentTermComponent } from './content-term.component';
export { RichTextComponent } from './rich-text.component';

/** Spread into a standalone component's `imports` to use the whole vocabulary. */
export const EVENT_CONTENT = [
  ContentSectionComponent,
  ContentStepsComponent,
  ContentStepComponent,
  ContentTextComponent,
  ContentNoteComponent,
  ContentListComponent,
  ContentTableComponent,
  ContentFigureComponent,
  ContentChecklistComponent,
  ContentTermComponent,
  RichTextComponent,
] as const;
