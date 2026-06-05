import {
  Component,
  computed,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

export interface CategoryChartItem {
  category: string;
  amount: number;
}

@Component({
  selector: 'app-category-chart',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl:
    './category-chart.component.html',
  styleUrls: [
    './category-chart.component.scss',
  ],
})
export class CategoryChartComponent {
  readonly title =
    input('Gastos por Categoría');

  readonly data =
    input<CategoryChartItem[]>([]);

  readonly total =
    computed(() =>
      this.data().reduce(
        (sum, item) =>
          sum + item.amount,
        0
      )
    );

  getPercentage(
    amount: number
  ): number {
    const total =
      this.total();

    if (!total) {
      return 0;
    }

    return Math.round(
      (amount * 100) / total
    );
  }
}