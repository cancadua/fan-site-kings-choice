import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  inject,
  input,
} from '@angular/core';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { slugify } from '../utils/slug';
import { ChecklistTicks } from './checklist-ticks';
import { ContentProgressComponent } from './content-progress.component';
import { HeadingAnchorComponent } from './heading-anchor.component';

/**
 * A single numbered step. Leave `marker` unset to use the automatic number from
 * the parent <app-content-steps>, or pass a custom glyph (e.g. a roman numeral).
 * Inside a checklist (`checklist` set on the parent) it gets a tick box.
 */
@Component({
  selector: 'app-content-step',
  standalone: true,
  imports: [AppIconComponent, HeadingAnchorComponent],
  host: {
    '[class.ec-step--done]': 'done()',
    '[attr.id]': 'stepId()',
    '[attr.data-toc]': 'heading() || null',
  },
  template: `
    <div class="ec-step__header">
      <span class="ec-step__marker">{{ marker() }}</span>
      <h2 class="ec-step__title">
        {{ heading() }}
        <app-heading-anchor [anchorId]="stepId()" [label]="heading()" />
      </h2>
      @if (isChecklist()) {
        <label class="ec-step__check">
          <input
            type="checkbox"
            class="ec-step__input"
            [checked]="done()"
            (change)="toggle()"
          />
          <span class="ec-step__box" aria-hidden="true">
            <app-icon name="check" />
          </span>
          <span class="visually-hidden">Done: {{ heading() }}</span>
        </label>
      }
    </div>
    <div class="ec-step__body"><ng-content /></div>
  `,
  styleUrl: './content-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentStepComponent {
  private readonly list = inject(ContentStepsComponent, { optional: true });

  readonly heading = input('');
  readonly marker = input('');

  /** Ticks are stored by this id, so reordering steps keeps them. */
  readonly stepId = computed(() => slugify(this.heading()));
  protected readonly isChecklist = computed(() => !!this.list?.checklist());
  protected readonly done = computed(
    () => this.list?.isDone(this.stepId()) ?? false
  );

  protected toggle(): void {
    this.list?.toggle(this.stepId());
  }
}

/**
 * Ordered container for <app-content-step> items. Drives automatic step
 * numbering via a CSS counter, so steps stay numbered correctly when reordered.
 *
 * Set `checklist` to a unique key to turn the steps into a checklist: each step
 * gets a tick box and progress is remembered in this browser.
 */
@Component({
  selector: 'app-content-steps',
  standalone: true,
  imports: [ContentProgressComponent],
  template: `
    @if (checklist()) {
      <app-content-progress
        [done]="doneCount()"
        [total]="steps().length"
        (resetTicks)="ticks.reset()"
      />
    }
    <ng-content />
  `,
  styleUrl: './content-steps.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentStepsComponent {
  /** Storage key for the checklist; empty means a plain numbered list. */
  readonly checklist = input('');

  protected readonly steps = contentChildren(ContentStepComponent);
  protected readonly ticks = new ChecklistTicks(() => this.checklist());

  /** Counts only ticks that match a current step, so renamed steps drop out. */
  protected readonly doneCount = computed(() => {
    const done = this.ticks.done();
    return this.steps().filter((step) => done.has(step.stepId())).length;
  });

  isDone(id: string): boolean {
    return this.ticks.done().has(id);
  }

  toggle(id: string): void {
    this.ticks.toggle(id);
  }
}
