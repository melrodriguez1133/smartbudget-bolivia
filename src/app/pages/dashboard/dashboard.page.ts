import {
  Component,
  computed,
  signal,
} from '@angular/core';

import {
  IonContent, IonHeader, IonToolbar, IonIcon } from '@ionic/angular/standalone';

import { AppHeaderComponent } from '../../shared/components/layout/app-header/app-header.component';
import { AppPageTitleComponent } from '../../shared/components/layout/app-page-title/app-page-title.component';

import { BalanceCardComponent } from '../../shared/components/cards/balance-card/balance-card.component';
import { SummaryCardComponent } from '../../shared/components/cards/summary-card/summary-card.component';
import { MetricCardComponent } from '../../shared/components/cards/metric-card/metric-card.component';

import { FinancialSummaryComponent } from '../../shared/components/dashboard/financial-summary/financial-summary.component';
import { QuickActionsComponent } from '../../shared/components/dashboard/quick-actions/quick-actions.component';

import {
  UpcomingPaymentsComponent,
  UpcomingPayment,
} from '../../shared/components/dashboard/upcoming-payments/upcoming-payments.component';

import { addIcons } from 'ionicons';
import { person, personCircleOutline, arrowDownOutline, arrowUpOutline, cardOutline, walletOutline, homeOutline, swapHorizontalOutline, settingsOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { BottomNavigationComponent } from '../../shared/components/bottom-navigation/bottom-navigation.component';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [IonToolbar,IonIcon, IonHeader, 
    IonContent,
    RouterLink,
    AppHeaderComponent,
    AppPageTitleComponent,
    BalanceCardComponent,
    SummaryCardComponent,
    MetricCardComponent,
    FinancialSummaryComponent,
    QuickActionsComponent,
    UpcomingPaymentsComponent,
    BottomNavigationComponent
  ],
  templateUrl:
    './dashboard.page.html',
  styleUrls: [
    './dashboard.page.scss',
  ],
})
export class DashboardPage {
  constructor() {
  addIcons({personCircleOutline,arrowDownOutline,arrowUpOutline,cardOutline,walletOutline,homeOutline,swapHorizontalOutline,settingsOutline,person});
}
  readonly totalIncome =
    signal(12000);

  readonly totalExpenses =
    signal(4300);

  readonly totalSavings =
    signal(2500);

  readonly totalDebt =
    signal(8200);

  readonly availableBalance =
    computed(() =>
      this.totalIncome() -
      this.totalExpenses()
    );

  readonly upcomingPayments =
    signal<UpcomingPayment[]>(
      [
        {
          id: '1',
          description:
            'Internet',
          amount: 250,
          dueDate:
            '2026-06-10',
          type:
            'fixed-expense',
        },
        {
          id: '2',
          description:
            'Laptop',
          amount: 600,
          dueDate:
            '2026-06-15',
          type:
            'installment',
        },
        {
          id: '3',
          description:
            'Banco Unión',
          amount: 900,
          dueDate:
            '2026-06-20',
          type: 'debt',
        },
      ]
    );

  addIncome(): void {
    console.log(
      'add income'
    );
  }

  addExpense(): void {
    console.log(
      'add expense'
    );
  }

  addDebt(): void {
    console.log(
      'add debt'
    );
  }

  addSaving(): void {
    console.log(
      'add saving'
    );
  }

  openPayment(
    payment: UpcomingPayment
  ): void {
    console.log(payment);
  }
}