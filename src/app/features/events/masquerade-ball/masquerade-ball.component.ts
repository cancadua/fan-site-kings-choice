import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppTabsComponent } from '../../../shared/app-tabs/app-tabs.component';
import { TabbedPage } from '../../../shared/app-tabs/tabbed-page';
import { Event } from '../../../core/enums/events';
import { eventPath } from '../event-tabs';
import { MasqueradeBallTabs } from './masquerade-ball.schema';
import { EVENT_CONTENT } from '../../../shared/event-content';

@Component({
  selector: 'app-masquerade-ball',
  standalone: true,
  imports: [AppTabsComponent, ...EVENT_CONTENT],
  templateUrl: './masquerade-ball.component.html',
  styleUrl: './masquerade-ball.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasqueradeBallComponent extends TabbedPage {
  constructor() {
    super(MasqueradeBallTabs, eventPath(Event.MasqueradeBall));
  }
}
