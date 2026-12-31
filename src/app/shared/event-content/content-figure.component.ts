import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A small cut from a game screen with lettered marks and their legend. */
export interface ContentFigure {
  /** File in `assets/img/guides/`. */
  src: string;
  width: number;
  height: number;
  /** What the picture shows, for screen readers. */
  alt: string;
  /** Lettered A, B, C… in this order. `at` is the center of the mark in percent of the picture. */
  marks: { at: [left: number, top: number]; text: string }[];
  /** One sentence under the legend. */
  note?: string;
}

/** Letters, not numbers: the game screens are full of numbers. */
@Component({
  selector: 'app-content-figure',
  standalone: true,
  template: `
    <figure class="ec-figure">
      <div class="ec-figure__frame">
        <img
          class="ec-figure__image"
          [src]="'assets/img/guides/' + figure().src"
          [width]="figure().width"
          [height]="figure().height"
          [alt]="figure().alt"
          loading="lazy"
          decoding="async"
        />
        @for (mark of figure().marks; track $index) {
          <span
            class="ec-figure__letter ec-figure__letter--on-image"
            aria-hidden="true"
            [style.left.%]="mark.at[0]"
            [style.top.%]="mark.at[1]"
            >{{ letter($index) }}</span
          >
        }
      </div>
      <figcaption class="ec-figure__caption">
        <ul class="ec-figure__legend">
          @for (mark of figure().marks; track $index) {
            <li>
              <span class="ec-figure__letter" aria-hidden="true">{{
                letter($index)
              }}</span>
              <span>{{ mark.text }}</span>
            </li>
          }
        </ul>
        @if (figure().note; as note) {
          <p>{{ note }}</p>
        }
      </figcaption>
    </figure>
  `,
  styleUrl: './content-figure.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentFigureComponent {
  readonly figure = input.required<ContentFigure>();

  protected letter(index: number): string {
    return String.fromCharCode(65 + index);
  }
}
