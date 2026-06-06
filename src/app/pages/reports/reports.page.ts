import {
  Component,
  signal,
} from '@angular/core';

import {
  IonIcon,
  IonContent,
  IonHeader,
  IonToolbar
} from '@ionic/angular/standalone';

import { AppHeaderComponent } from '../../shared/components/layout/app-header/app-header.component';
import { AppPageTitleComponent } from '../../shared/components/layout/app-page-title/app-page-title.component';

import {
  ReportFilterComponent,
  ReportPeriod,
} from '../../shared/components/reports/report-filter/report-filter.component';

import {
  CategoryChartComponent,
  CategoryChartItem,
} from '../../shared/components/reports/category-chart/category-chart.component';

import {
  MonthlyChartComponent,
  MonthlyChartItem,
} from '../../shared/components/reports/monthly-chart/monthly-chart.component';

import { FinancialSummaryComponent } from '../../shared/components/dashboard/financial-summary/financial-summary.component';
import { RouterLink } from '@angular/router';
import { BottomNavigationComponent } from '../../shared/components/bottom-navigation/bottom-navigation.component';
@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [IonIcon, IonToolbar, IonHeader, 
    IonContent,
    RouterLink,
    AppHeaderComponent,
    AppPageTitleComponent,
    ReportFilterComponent,
    CategoryChartComponent,
    MonthlyChartComponent,
    FinancialSummaryComponent,
    BottomNavigationComponent,
  ],
  templateUrl:
    './reports.page.html',
  styleUrls: [
    './reports.page.scss',
  ],
})
export class ReportsPage {
  readonly selectedPeriod =
    signal<ReportPeriod>(
      'month'
    );

  readonly categoryData =
    signal<CategoryChartItem[]>([
      {
        category:
          'Alimentación',
        amount: 1450,
      },
      {
        category:
          'Transporte',
        amount: 780,
      },
      {
        category:
          'Servicios',
        amount: 980,
      },
      {
        category:
          'Entretenimiento',
        amount: 550,
      },
    ]);

  readonly monthlyData =
    signal<MonthlyChartItem[]>([
      {
        month: 'Ene',
        amount: 3200,
      },
      {
        month: 'Feb',
        amount: 2800,
      },
      {
        month: 'Mar',
        amount: 3900,
      },
      {
        month: 'Abr',
        amount: 4200,
      },
      {
        month: 'May',
        amount: 3600,
      },
      {
        month: 'Jun',
        amount: 4700,
      },
    ]);

  readonly totalIncome =
    signal(12000);

  readonly totalExpenses =
    signal(5200);

  readonly totalSavings =
    signal(3500);

  readonly totalDebt =
    signal(8200);

  onPeriodChanged(
    period: ReportPeriod
  ): void {
    this.selectedPeriod.set(
      period
    );
  }
}