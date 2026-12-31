import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppTabsComponent } from '../../../shared/app-tabs/app-tabs.component';
import { TabbedPage } from '../../../shared/app-tabs/tabbed-page';
import { Event } from '../../../core/enums/events';
import { EjScoreComponent } from '../ej-score/ej-score.component';
import { EJ_SCORES } from '../ej-score/ej-scores';
import { eventPath } from '../event-tabs';
import { MasqueradeBallTabs } from './masquerade-ball.schema';
import {
  type ContentFigure,
  EVENT_CONTENT,
} from '../../../shared/event-content';

@Component({
  selector: 'app-masquerade-ball',
  standalone: true,
  imports: [AppTabsComponent, EjScoreComponent, ...EVENT_CONTENT],
  templateUrl: './masquerade-ball.component.html',
  styleUrl: './masquerade-ball.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasqueradeBallComponent extends TabbedPage {
  protected readonly lineup: ContentFigure = {
    src: 'masquerade-ball-lineup.webp',
    width: 840,
    height: 736,
    alt: 'Five Lovers in masks, in the order they dance',
    marks: [
      { at: [17, 8], text: 'Mask level, with its color around the mask.' },
      { at: [3, 36], text: 'Technique: what a hit takes from the opponent.' },
      {
        at: [17, 36],
        text: 'Popularity: what the Lover can lose before she leaves.',
      },
      {
        at: [4, 87],
        text: 'Charm. Only for the Charm contest and the lead dancer.',
      },
    ],
    note: 'Slot 1 is on the left, slot 5 on the right.',
  };

  protected readonly draw: ContentFigure = {
    src: 'masquerade-ball-draw.webp',
    width: 840,
    height: 895,
    alt: 'Choosing one of three masks',
    marks: [
      { at: [4, 11], text: 'UP!: raises a mask you already have.' },
      { at: [4, 32], text: 'NEW: a mask you do not have yet.' },
      { at: [83, 4], text: 'What every level of this mask gives.' },
      { at: [4, 88], text: 'Draws left to a sure purple mask.' },
    ],
  };

  protected readonly ejScore = EJ_SCORES[Event.MasqueradeBall];

  constructor() {
    super(MasqueradeBallTabs, eventPath(Event.MasqueradeBall));
  }
}
