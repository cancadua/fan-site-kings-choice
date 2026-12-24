import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppTabsComponent } from '../../../shared/app-tabs/app-tabs.component';
import { TabbedPage } from '../../../shared/app-tabs/tabbed-page';
import { EVENT_CONTENT } from '../../../shared/event-content';
import { EVENT_TABS, eventPath } from '../event-tabs';
import { EjScoreComponent } from '../ej-score/ej-score.component';
import { EJ_SCORES } from '../ej-score/ej-scores';
import { STANDARD_GUIDES } from './standard-guides';
import { StandardEvent, isShortGuide } from './standard-infos';

const eventFromRoute = (): StandardEvent =>
  inject(ActivatedRoute).snapshot.paramMap.get('event') as StandardEvent;

/**
 * Page of every event built from the shared template. The event comes from the URL and
 * is read once, so the events page creates a new instance for each event.
 */
@Component({
  selector: 'app-standard-event',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    AppTabsComponent,
    EjScoreComponent,
    ...EVENT_CONTENT,
  ],
  templateUrl: './standard-event.component.html',
  styles: ':host { display: contents; }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StandardEventComponent extends TabbedPage {
  protected readonly event = eventFromRoute();
  protected readonly guide = STANDARD_GUIDES[this.event];
  protected readonly ejScore = EJ_SCORES[this.event];
  protected readonly isShort = isShortGuide(this.event);

  constructor() {
    const event = eventFromRoute();
    super(EVENT_TABS[event], eventPath(event));
  }
}
