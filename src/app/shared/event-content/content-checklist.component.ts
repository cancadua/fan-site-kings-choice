import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { slugify } from '../utils/slug';
import { ChecklistTicks, Renewal } from './checklist-ticks';
import { ContentProgressComponent } from './content-progress.component';

export interface ContentChecklist {
  /** Unique storage key. */
  key: string;
  /** Clears the ticks every day or week. */
  renewal?: Renewal;
  items: { title: string; text?: string }[];
}

/** A compact list of things to tick off, one row each. For long steps use <app-content-steps>. */
@Component({
  selector: 'app-content-checklist',
  standalone: true,
  imports: [AppIconComponent, ContentProgressComponent],
  template: `
    <app-content-progress
      [done]="doneCount()"
      [total]="rows().length"
      (resetTicks)="ticks.reset()"
    />
    <ul class="ec-checklist">
      @for (row of rows(); track row.id) {
        <li>
          <label
            class="ec-checklist__row"
            [class.ec-checklist__row--done]="ticks.done().has(row.id)"
          >
            <input
              type="checkbox"
              class="ec-checklist__input"
              [checked]="ticks.done().has(row.id)"
              (change)="ticks.toggle(row.id)"
            />
            <span class="ec-checklist__box" aria-hidden="true">
              <app-icon name="check" />
            </span>
            <span>
              <span class="ec-checklist__title">{{ row.title }}</span>
              @if (row.text) {
                <span class="ec-checklist__text">{{ row.text }}</span>
              }
            </span>
          </label>
        </li>
      }
    </ul>
  `,
  styleUrl: './content-checklist.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentChecklistComponent {
  readonly checklist = input.required<ContentChecklist>();

  protected readonly ticks = new ChecklistTicks(
    () => this.checklist().key,
    () => this.checklist().renewal
  );
  /** Ticks are stored by title, so reordering rows keeps them. */
  protected readonly rows = computed(() =>
    this.checklist().items.map((item) => ({ ...item, id: slugify(item.title) }))
  );
  protected readonly doneCount = computed(
    () => this.rows().filter(({ id }) => this.ticks.done().has(id)).length
  );
}
