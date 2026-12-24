import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { NavHubItem } from './nav-hub.schema';

/**
 * Top of a nav-hub article: the item's artwork (or a flat band with its icon),
 * the page title, the subtitle and when the guide was last reviewed.
 */
@Component({
  selector: 'app-nav-hub-article-header',
  standalone: true,
  imports: [AppIconComponent],
  template: `
    @let active = item();
    <header class="hero" [class.hero--banner]="!!active.banner">
      @if (active.banner; as banner) {
        <img
          class="hero__banner"
          [src]="banner.src"
          [width]="banner.width"
          [height]="banner.height"
          [style.object-position]="banner.focus"
          alt=""
          decoding="async"
        />
      } @else {
        <app-icon class="hero__mark" [name]="active.icon ?? 'swords'" />
      }
      <div class="hero__text">
        <h1 class="hero__title">{{ active.title }}</h1>
        @if (active.subtitle) {
          <p class="hero__subtitle">{{ active.subtitle }}</p>
        }
        @if (active.tags?.length || reviewedLabel()) {
          <ul class="hero__meta">
            @for (tag of active.tags; track tag) {
              <li>{{ tag }}</li>
            }
            @if (reviewedLabel(); as reviewed) {
              <li>
                Reviewed
                <time [attr.datetime]="active.reviewed">{{ reviewed }}</time>
              </li>
            }
          </ul>
        }
      </div>
    </header>
  `,
  styleUrl: './nav-hub-article-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavHubArticleHeaderComponent {
  readonly item = input.required<NavHubItem>();

  /** "Oct 2026"; fixed locale and UTC so prerendered and live pages match. */
  protected readonly reviewedLabel = computed(() => {
    const iso = this.item().reviewed;
    if (!iso) return null;
    return new Date(iso).toLocaleDateString('en-GB', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  });
}
