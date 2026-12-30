import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppTabsComponent } from '../../../shared/app-tabs/app-tabs.component';
import { TabbedPage } from '../../../shared/app-tabs/tabbed-page';
import { Event } from '../../../core/enums/events';
import { eventPath } from '../event-tabs';
import { ReapWhatYouSowTabs } from './reap-what-you-sow.schema';
import {
  type ContentTable,
  EVENT_CONTENT,
} from '../../../shared/event-content';

@Component({
  selector: 'app-reap-what-you-sow',
  standalone: true,
  imports: [AppTabsComponent, ...EVENT_CONTENT],
  templateUrl: './reap-what-you-sow.component.html',
  styleUrl: './reap-what-you-sow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReapWhatYouSowComponent extends TabbedPage {
  readonly plantingPoints: ContentTable = {
    label: 'Points for planting one crop',
    columns: ['Rarity', 'Points'],
    rows: [
      ['Flawed', '2,000'],
      ['Common', '3,000'],
      ['Fine', '5,000'],
      ['Excellent', '7,000'],
    ],
  };

  readonly neighbors: ContentTable = {
    label: 'Crops that give a bonus next to each other',
    columns: ['Crop', 'Put it next to'],
    rows: [
      ['Storks', 'Frogs, turtles, rabbits'],
      ['Wolves', 'Rabbits, squirrels, deer'],
      ['Frogs, turtles', 'Lotus, reeds'],
      ['Rabbits', 'Mushrooms, reeds'],
      ['Squirrels', 'Mushrooms, trees'],
      ['Deer', 'Berries, reeds'],
      ['Reeds', 'Reeds, lotus'],
      ['Berries, mushrooms, trees', 'Each other, grass'],
    ],
  };

  constructor() {
    super(ReapWhatYouSowTabs, eventPath(Event.ReapWhatYouSow));
  }
}
