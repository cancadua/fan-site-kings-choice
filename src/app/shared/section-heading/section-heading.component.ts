import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Home page section title with a one-line explanation. */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  template: `
    <h2 class="title">{{ heading() }}</h2>
    @if (subtitle()) {
      <p class="subtitle">{{ subtitle() }}</p>
    }
  `,
  styleUrl: './section-heading.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeadingComponent {
  readonly heading = input.required<string>();
  readonly subtitle = input('');
}
