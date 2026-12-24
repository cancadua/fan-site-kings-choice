import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RichTextComponent } from './rich-text.component';

/** A bulleted list with the shared gold dots. Items may mark glossary terms as `[[key|words]]`. */
@Component({
  selector: 'app-content-list',
  standalone: true,
  imports: [RichTextComponent],
  template: `
    <ul class="ec-list">
      @for (item of items(); track $index) {
        <li><app-rich-text [text]="item" /></li>
      }
    </ul>
  `,
  styleUrl: './content-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentListComponent {
  readonly items = input<string[]>([]);
}
