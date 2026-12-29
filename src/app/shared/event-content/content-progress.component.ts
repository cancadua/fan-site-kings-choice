import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';

/** "3 / 8 done" with a bar and a reset button, shown above a checklist. */
@Component({
  selector: 'app-content-progress',
  standalone: true,
  template: `
    <span class="ec-progress__label">
      <strong>{{ done() }}</strong> / {{ total() }} done
    </span>
    <span
      class="ec-progress__bar"
      role="progressbar"
      aria-label="Checklist progress"
      [attr.aria-valuenow]="done()"
      aria-valuemin="0"
      [attr.aria-valuemax]="total()"
    >
      <span class="ec-progress__fill" [style.transform]="fillScale()"></span>
    </span>
    @if (done()) {
      <button
        type="button"
        class="ec-progress__reset"
        (click)="resetTicks.emit()"
      >
        Reset
      </button>
    }
  `,
  styleUrl: './content-progress.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentProgressComponent {
  readonly done = input.required<number>();
  readonly total = input.required<number>();
  readonly resetTicks = output<void>();

  protected readonly fillScale = computed(
    () => `scaleX(${this.total() ? this.done() / this.total() : 0})`
  );
}
