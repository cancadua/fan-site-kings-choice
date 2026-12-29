import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SeoService } from '../../core/seo/seo.service';
import { EVENT_CONTENT } from '../../shared/event-content';
import { NavHubComponent } from '../../shared/nav-hub/nav-hub.component';
import {
  PROGRESSION_PATH,
  PROGRESSION_SECTIONS,
  progressionPath,
} from './progression.data';

@Component({
  selector: 'app-progression',
  standalone: true,
  imports: [RouterLink, NavHubComponent, ...EVENT_CONTENT],
  templateUrl: './progression.component.html',
  styleUrl: './progression.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressionComponent {
  private readonly router = inject(Router);

  protected readonly sections = PROGRESSION_SECTIONS;
  protected readonly sectionHref = progressionPath;

  private readonly requested = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('section')))
  );
  /** Unknown ids fall back to the first page. */
  protected readonly active = computed(
    () =>
      this.sections.find(({ id }) => id === this.requested()) ??
      this.sections[0]
  );

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const { id, title, seo: texts } = this.active();
      const path = progressionPath(id);
      seo.update({
        ...texts,
        path,
        breadcrumbs: [
          { name: 'Progression', path: PROGRESSION_PATH },
          ...(path === PROGRESSION_PATH ? [] : [{ name: title, path }]),
        ],
      });
    });
  }

  protected onSectionChange(id: string): void {
    this.router.navigateByUrl(progressionPath(id), { replaceUrl: true });
  }
}
