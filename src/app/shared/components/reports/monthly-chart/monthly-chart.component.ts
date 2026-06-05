import {
  Component,
  computed,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

export interface MonthlyChartItem {
  month: string;
  amount: number;
}

@Component({
  selector: 'app-monthly-chart',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl:
    './monthly-chart.component.html',
  styleUrls: [
    './monthly-chart.component.scss',
  ],
})
export class MonthlyChartComponent {
  readonly title =
    input('Evolución Mensual');

  readonly data =
    input<MonthlyChartItem[]>([]);

  readonly maxValue =
    computed(() => {
      const values =
        this.data().map(
          item => item.amount
        );

      return Math.max(
        ...values,
        1
      );
    });

  getHeight(
    amount: number
  ): number {
    return (
      (amount * 100) /
      this.maxValue()
    );
  }
}