import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppTabsComponent } from '../../../shared/app-tabs/app-tabs.component';
import { TabbedPage } from '../../../shared/app-tabs/tabbed-page';
import { Event } from '../../../core/enums/events';
import { EjScoreComponent } from '../ej-score/ej-score.component';
import { EJ_SCORES } from '../ej-score/ej-scores';
import { eventPath } from '../event-tabs';
import { MasqueradeBallTabs } from './masquerade-ball.schema';
import { EVENT_CONTENT } from '../../../shared/event-content';

@Component({
  selector: 'app-masquerade-ball',
  standalone: true,
  imports: [AppTabsComponent, EjScoreComponent, ...EVENT_CONTENT],
  templateUrl: './masquerade-ball.component.html',
  styleUrl: './masquerade-ball.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasqueradeBallComponent extends TabbedPage {
  protected readonly ejScore = EJ_SCORES[Event.MasqueradeBall];

  constructor() {
    super(MasqueradeBallTabs, eventPath(Event.MasqueradeBall));
  }
}
