import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavHubFact } from '../nav-hub/nav-hub.schema';

/** A strip of at-a-glance facts (duration, team size, costs) under a title. */
@Component({
  selector: 'app-key-facts',
  standalone: true,
  template: `
    <ul class="key-facts" aria-label="Key facts">
      @for (fact of facts(); track fact.label) {
        <li class="key-fact">
          <span class="key-fact__label">{{ fact.label }}</span>
          @for (entry of fact.tagged; track $index) {
            <span
              class="key-fact__value key-fact__value--tagged"
              [class.key-fact__value--stacked]="entry.tags.length > 1"
            >
              @for (tag of entry.tags; track tag.label) {
                <span class="tag" [class]="'tag--' + tag.tone">{{
                  tag.label
                }}</span>
              }
              <span class="key-fact__shared">{{ entry.value }}</span>
            </span>
          } @empty {
            <span class="key-fact__value">
              @for (part of parts(fact.value); track $index) {
                <span>{{ part }}</span
                >{{ $last ? '' : ' ' }}
              }
            </span>
          }
          @if (fact.detail) {
            <span class="key-fact__detail">
              @for (part of parts(fact.detail); track $index) {
                <span>{{ part }}</span
                >{{ $last ? '' : ' ' }}
              }
            </span>
          }
        </li>
      }
    </ul>
  `,
  styleUrl: './key-facts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyFactsComponent {
  readonly facts = input.required<NavHubFact[]>();

  /** "Max 40 · +5 / 30 min" breaks after the dot, never inside "+5 / 30 min". */
  protected parts(value: string): string[] {
    const parts = value.split(' · ');
    return parts.map((part, i) => (i < parts.length - 1 ? `${part} ·` : part));
  }
}
