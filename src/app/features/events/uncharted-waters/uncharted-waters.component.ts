import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppTabsComponent } from '../../../shared/app-tabs/app-tabs.component';
import { TabbedPage } from '../../../shared/app-tabs/tabbed-page';
import { Event } from '../../../core/enums/events';
import { eventPath } from '../event-tabs';
import {
  type ContentFigure,
  EVENT_CONTENT,
} from '../../../shared/event-content';
import { UwGoodsTableComponent } from './uw-goods-table/uw-goods-table.component';
import { UwCitiesToolComponent } from './uw-cities-tool/uw-cities-tool.component';
import { UnchartedWaterTabs } from './uncharted-waters.schema';

@Component({
  selector: 'app-uncharted-waters',
  standalone: true,
  imports: [
    AppTabsComponent,
    UwCitiesToolComponent,
    UwGoodsTableComponent,
    ...EVENT_CONTENT,
  ],
  templateUrl: './uncharted-waters.component.html',
  styleUrl: './uncharted-waters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnchartedWatersComponent extends TabbedPage {
  protected readonly mapMarks: ContentFigure = {
    src: 'uncharted-waters-map.webp',
    width: 480,
    height: 412,
    alt: 'Stockholm on the map with the counters in the corner',
    marks: [
      {
        at: [44, 17],
        text: 'Specialty of the city, usually its cheapest good.',
      },
      {
        at: [55, 8],
        text: "Voyager's Wealth: your coins and the goods on board. It decides the ranking.",
      },
      { at: [73, 22], text: 'Coins you can spend now.' },
      {
        at: [51, 41],
        text: 'Supply Barrels. With none left you see the time to the next one.',
      },
      { at: [54, 49], text: 'Time until all prices change.' },
      { at: [76, 62], text: 'Products Info: where your goods sell best.' },
    ],
  };

  protected readonly marketMarks: ContentFigure = {
    src: 'uncharted-waters-market.webp',
    width: 840,
    height: 381,
    alt: 'Four goods on the Purchase tab in Nassau',
    marks: [
      {
        at: [34, 9],
        text: 'Price now, and how it compares with the base price.',
      },
      { at: [91, 77], text: 'Weight of one piece.' },
      { at: [4.5, 35], text: 'Pieces left in this city.' },
      { at: [41.5, 7], text: 'Thumb: the price is 94% or lower.' },
    ],
  };

  protected readonly infoMarks: ContentFigure = {
    src: 'uncharted-waters-info.webp',
    width: 798,
    height: 725,
    alt: 'Products Info with a hold full of Firearms',
    marks: [
      { at: [10, 13], text: 'Best city for what you carry.' },
      { at: [59, 22], text: 'Yellow: a good you have on board.' },
      { at: [95, 20], text: 'Another good that sells well there.' },
      { at: [59, 87], text: 'Red: you would sell below the base price.' },
    ],
  };

  constructor() {
    super(UnchartedWaterTabs, eventPath(Event.UnchartedWaters));
  }
}
