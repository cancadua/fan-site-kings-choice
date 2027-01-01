import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Good {
  name: string;
  baseCost: number;
  weight: number;
}

/** Base prices worked out from prices and percentages in six cities, January 2027. */
const GOODS: Good[] = [
  { name: 'Agate', baseCost: 1000, weight: 100 },
  { name: 'Alcohol', baseCost: 850, weight: 65 },
  { name: 'Bananas', baseCost: 50, weight: 4 },
  { name: 'Carpets', baseCost: 400, weight: 30 },
  { name: 'Cloth', baseCost: 250, weight: 22 },
  { name: 'Diamonds', baseCost: 1200, weight: 80 },
  { name: 'Dye', baseCost: 300, weight: 20 },
  { name: 'Firearms', baseCost: 1100, weight: 100 },
  { name: 'Fish', baseCost: 70, weight: 5 },
  { name: 'Gold', baseCost: 900, weight: 75 },
  { name: 'Leather', baseCost: 200, weight: 16 },
  { name: 'Meat', baseCost: 90, weight: 6 },
  { name: 'Medicine', baseCost: 150, weight: 11 },
  { name: 'Paper', baseCost: 130, weight: 13 },
  { name: 'Peanuts', baseCost: 110, weight: 10 },
  { name: 'Pearls', baseCost: 750, weight: 68 },
  { name: 'Porcelain', baseCost: 800, weight: 57 },
  { name: 'Tea leaves', baseCost: 450, weight: 37 },
  { name: 'Tin', baseCost: 350, weight: 25 },
  { name: 'Tobacco', baseCost: 500, weight: 50 },
];

/** Goods at or above this value per weight are marked as the best cargo. */
const BEST_VALUE = 14.5;

/**
 * Uncharted Waters goods sorted by value per unit of weight. The hold is
 * limited by weight, so denser goods earn more from a full hold.
 */
@Component({
  selector: 'app-uw-goods-table',
  standalone: true,
  template: `
    <div class="table-wrap" tabindex="0" role="region" aria-label="Goods">
      <table class="goods">
        <thead>
          <tr>
            <th scope="col">Good</th>
            <th scope="col">Base cost</th>
            <th scope="col">Weight</th>
            <th scope="col">Value / weight</th>
          </tr>
        </thead>
        <tbody>
          @for (good of goods; track good.name) {
            <tr [class.goods__best]="good.value >= best">
              <th scope="row">{{ good.name }}</th>
              <td>{{ good.baseCost }}</td>
              <td>{{ good.weight }}</td>
              <td class="goods__value">{{ good.value.toFixed(1) }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styleUrl: './uw-goods-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UwGoodsTableComponent {
  protected readonly best = BEST_VALUE;
  protected readonly goods = GOODS.map((good) => ({
    ...good,
    value: good.baseCost / good.weight,
  })).sort((a, b) => b.value - a.value);
}
