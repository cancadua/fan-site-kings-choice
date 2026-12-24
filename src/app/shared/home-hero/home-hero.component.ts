import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteSearch } from '../../core/search/site-search.service';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { WhatsNewComponent } from '../whats-new/whats-new.component';

/** Home page hero: tavern artwork, search and the latest guide. */
@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [AppIconComponent, WhatsNewComponent],
  templateUrl: './home-hero.component.html',
  styleUrl: './home-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeHeroComponent {
  protected readonly search = inject(SiteSearch);
}
