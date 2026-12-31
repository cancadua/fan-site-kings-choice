import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppTabsComponent } from '../../../shared/app-tabs/app-tabs.component';
import { TabbedPage } from '../../../shared/app-tabs/tabbed-page';
import { Event } from '../../../core/enums/events';
import { eventPath } from '../event-tabs';
import { ReapWhatYouSowTabs } from './reap-what-you-sow.schema';
import {
  type ContentFigure,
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
  readonly rarityChances: ContentTable = {
    label: 'Chance for each crop rarity by Exploration Level',
    columns: ['Rarity', 'Level 2', 'Level 3'],
    rows: [
      ['Flawed', '33%', '25%'],
      ['Common', '33%', '25%'],
      ['Fine', '32%', '25%'],
      ['Excellent', '1%', '23%'],
      ['Rare', '0.5%', '1%'],
      ['Exquisite', '0.3%', '0.6%'],
      ['Perfect', '0.2%', '0.4%'],
      ['Legendary', '0%', '0%'],
    ],
  };

  readonly cropValues: ContentTable = {
    label: 'Points for planting and production time by rarity',
    columns: ['Rarity', 'Planting', 'Per piece'],
    rows: [
      ['Flawed', '2,000', '90 s'],
      ['Common', '3,000', '120 s'],
      ['Fine', '5,000', '150 s'],
      ['Excellent', '7,000', '180 s'],
    ],
  };

  readonly harvestValues: ContentTable = {
    label: 'Crop value by kind and rarity',
    columns: ['Crop', 'Common · Fine · Excellent'],
    rows: [
      ['Trees, lions', '21K · 33K · ?'],
      ['Berries, mushrooms, lotus, storks', '18K · 29K · 43K'],
      ['Grass, reeds, frogs, turtles, deer', '15K · 25K · 35K'],
    ],
  };

  readonly statues: ContentTable = {
    label: 'Kinds of statues',
    columns: ['Kind', 'What it does'],
    rows: [
      ['Blessing', 'One more crop fits on every tile of one terrain'],
      ['Modification', 'More kinds of crops grow on a terrain'],
      ['New food', 'An animal gets a bonus from one more crop'],
      ['Animal', 'Its bonus needs one kind of food less'],
    ],
  };

  readonly tiles: ContentTable = {
    label: 'Best tile and other tiles for each crop',
    columns: ['Crop', 'Best tile', 'Also on'],
    rows: [
      ['Grass', 'Grass', 'Land, Sand'],
      ['Berries', 'Sand', 'Grass, Forest'],
      ['Mushrooms', 'Land', 'Sand, Forest'],
      ['Trees', 'Forest', 'Grass, Land'],
      ['Lotus', 'Swamp', 'Lake'],
      ['Reeds', 'Lake', 'Swamp'],
      ['Frogs', 'Swamp', 'Lake'],
      ['Rabbits', 'Grass', '?'],
      ['Squirrels', 'Forest', '?'],
      ['Deer', 'Land', 'Grass, Sand, Forest'],
      ['Turtles, storks', '–', 'Lake, Swamp'],
      ['Lions', '–', 'Grass, Land, Sand, Forest'],
    ],
  };

  readonly tileMarks: ContentFigure = {
    src: 'reap-what-you-sow-tiles.webp',
    width: 840,
    height: 645,
    alt: 'The island after choosing a frog card',
    marks: [
      { at: [47, 10], text: 'Green frame: a free place on the best tile.' },
      { at: [85, 20], text: 'Blue mark: food for your crop.' },
      { at: [37, 19], text: 'Red mark: an animal that eats your crop.' },
      { at: [97, 55], text: '3 of 3 crops: this tile is full.' },
      {
        at: [55, 47],
        text: 'Blessing Tree: extra points for every crop next to it.',
      },
    ],
    note: 'Faded tiles do nothing for the chosen card.',
  };

  readonly neighbors: ContentTable = {
    label: 'Crops that give a bonus next to each other',
    columns: ['Crop', 'Put it next to'],
    rows: [
      ['Grass, berries, mushrooms, trees', 'Two different ones of these four'],
      ['Lotus, reeds', 'Both lotus and reeds'],
      ['Frogs, turtles', 'Lotus, reeds'],
      ['Rabbits', 'Grass, mushrooms'],
      ['Squirrels', 'Mushrooms, trees'],
      ['Deer', 'Grass, berries'],
      ['Storks', 'Frogs, turtles, rabbits'],
      ['Wolves', 'Rabbits, squirrels, deer'],
      ['Lions', 'Rabbits, squirrels, deer'],
    ],
  };

  constructor() {
    super(ReapWhatYouSowTabs, eventPath(Event.ReapWhatYouSow));
  }
}
