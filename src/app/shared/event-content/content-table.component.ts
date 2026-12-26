import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A small table of numbers: the first column names the row, the others are values. */
export interface ContentTable {
  /** What the table shows, for screen readers. */
  label: string;
  columns: string[];
  rows: string[][];
}

@Component({
  selector: 'app-content-table',
  standalone: true,
  template: `
    <table class="ec-table" [attr.aria-label]="table().label">
      <thead>
        <tr>
          @for (column of table().columns; track $index) {
            <th scope="col">{{ column }}</th>
          }
        </tr>
      </thead>
      <tbody>
        @for (row of table().rows; track $index) {
          <tr>
            @for (cell of row; track $index) {
              @if ($first) {
                <th scope="row">{{ cell }}</th>
              } @else {
                <td>{{ cell }}</td>
              }
            }
          </tr>
        }
      </tbody>
    </table>
  `,
  styleUrl: './content-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentTableComponent {
  readonly table = input.required<ContentTable>();
}
