import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { filterNavItems } from './nav-hub-filter';
import { NavHubItem } from './nav-hub.schema';

/**
 * Phone-sized picker for a nav-hub: a button over the page artwork that
 * opens a bottom sheet with the full list. Built on a modal <dialog>, so focus
 * is trapped while open and Esc, the back gesture or a tap outside close it.
 */
@Component({
  selector: 'app-nav-hub-sheet',
  standalone: true,
  imports: [AppIconComponent],
  template: `
    <button
      type="button"
      class="trigger"
      aria-haspopup="dialog"
      (click)="open()"
    >
      {{ label() }} <app-icon name="chevronDown" />
    </button>

    <dialog
      class="sheet lock-scroll"
      #dialog
      [attr.aria-label]="label()"
      closedby="any"
    >
      <div class="sheet__panel" [class.sheet__panel--filterable]="filterable()">
        <div class="sheet__handle" aria-hidden="true"></div>
        <div class="sheet__header">
          <h2 class="sheet__title">{{ label() }}</h2>
          <button
            type="button"
            class="sheet__close"
            aria-label="Close"
            (click)="close()"
          >
            <app-icon name="close" />
          </button>
        </div>
        @if (filterable()) {
          <input
            class="sheet__filter"
            type="search"
            placeholder="Search…"
            aria-label="Search"
            enterkeyhint="go"
            autocomplete="off"
            [value]="query()"
            (input)="onQuery($event)"
            (keydown.enter)="pickFirst($event)"
          />
        }
        <ul class="sheet__list" #list>
          @for (item of visibleItems(); track item.id) {
            <li>
              <button
                type="button"
                class="sheet__item"
                [class.sheet__item--active]="item.id === activeId()"
                [attr.aria-current]="item.id === activeId() ? 'page' : null"
                (click)="pick(item.id)"
              >
                @if (item.icon; as icon) {
                  <app-icon class="sheet__item-icon" [name]="icon" />
                }
                <span class="sheet__item-text">
                  <span class="sheet__item-title">{{ item.title }}</span>
                  @if (showSubtitles() && item.subtitle) {
                    <span class="sheet__item-subtitle">{{
                      item.subtitle
                    }}</span>
                  }
                </span>
                @if (item.id === activeId()) {
                  <app-icon class="sheet__item-check" name="check" />
                }
              </button>
            </li>
          } @empty {
            <li class="sheet__empty">No matches</li>
          }
        </ul>
      </div>
    </dialog>
  `,
  styleUrl: './nav-hub-sheet.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavHubSheetComponent<T extends string = string> {
  readonly items = input.required<NavHubItem<T>[]>();
  readonly activeId = input.required<T>();
  readonly label = input('Sections');
  readonly showSubtitles = input(false);
  /** Shows a search box above the list. */
  readonly filterable = input(false);
  readonly choose = output<T>();

  private readonly dialog =
    viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  protected readonly query = signal('');
  protected readonly visibleItems = computed(() =>
    filterNavItems(this.items(), this.query())
  );

  constructor() {
    // A tap that lands on the <dialog> itself is a tap on the dimmed backdrop.
    afterNextRender(() => {
      const dialog = this.dialog().nativeElement;
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });

      // The keyboard covers the bottom of the page without resizing it, so the
      // sheet makes room for the end of the list itself.
      const viewport = window.visualViewport;
      viewport?.addEventListener('resize', () => {
        const covered = window.innerHeight - viewport.height * viewport.scale;
        dialog.style.setProperty('--keyboard', `${Math.max(0, covered)}px`);
      });
    });
  }

  protected open(): void {
    this.query.set('');
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.list().nativeElement.scrollTop = 0;
  }

  /** Enter opens the first match, once something is typed. */
  protected pickFirst(event: Event): void {
    // Focus goes back to the button that opened the sheet; the same key press
    // must not click it again.
    event.preventDefault();
    const [first] = this.visibleItems();
    if (first && this.query().trim()) this.pick(first.id);
  }

  protected pick(id: T): void {
    this.close();
    if (id !== this.activeId()) this.choose.emit(id);
  }
}
