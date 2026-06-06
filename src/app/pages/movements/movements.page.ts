import {
  Component,
  computed,
  signal,
} from '@angular/core';

import {
  IonIcon,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel, IonHeader, IonToolbar } from '@ionic/angular/standalone';

import { AppHeaderComponent } from '../../shared/components/layout/app-header/app-header.component';
import { AppPageTitleComponent } from '../../shared/components/layout/app-page-title/app-page-title.component';

import { MetricCardComponent } from '../../shared/components/cards/metric-card/metric-card.component';

import { TransactionItemComponent } from '../../shared/components/financial/transaction-item/transaction-item.component';

import { AppEmptyStateComponent } from '../../shared/components/layout/app-empty-state/app-empty-state.component';

import { Income } from '../../../models/income.interface';
import { Expense } from '../../../models/expense.interface';
import {
  Transaction
} from '../../shared/components/financial/transaction-item/transaction-item.component';
import { RouterLink } from '@angular/router';
import { BottomNavigationComponent } from '../../shared/components/bottom-navigation/bottom-navigation.component';

@Component({
  selector: 'app-movements',
  standalone: true,
  imports: [IonIcon, IonToolbar, IonHeader, 
    IonContent,
      RouterLink,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    AppHeaderComponent,
    AppPageTitleComponent,
    MetricCardComponent,
    TransactionItemComponent,
    AppEmptyStateComponent,
    BottomNavigationComponent,
  ],
  templateUrl:
    './movements.page.html',
  styleUrls: [
    './movements.page.scss',
  ],
})
export class MovementsPage {
  readonly selectedTab =
    signal<
      'all' |
      'income' |
      'expense'
    >('all');

  readonly incomes =
    signal<Income[]>([
      {
        id: '1',
        description:
          'Salario',
        amount: 8500,
        currency: 'BOB',
        date:
          '2026-06-01',
        category: 'Trabajo',
        recurring: true,  
      },
      {
        id: '2',
        description:
          'Freelance',
        amount: 1200,
        currency: 'BOB',
        date:
          '2026-06-05',
        category: 'Trabajo',
        recurring: false,  
      },
    ]);
    

  readonly expenses =
    signal<Expense[]>([
      {
        id: '1',
        description:
          'Supermercado',
        amount: 450,
        category:
          'Alimentación',
        currency: 'BOB',
        date:
          '2026-06-03',
      },
      {
        id: '2',
        description:
          'Transporte',
        amount: 120,
        category:
          'Movilidad',
        currency: 'BOB',
        date:
          '2026-06-04',
      },
    ]);

  readonly totalIncome =
    computed(() =>
      this.incomes().reduce(
        (sum, income) =>
          sum + income.amount,
        0
      )
    );

  readonly totalExpense =
    computed(() =>
      this.expenses().reduce(
        (sum, expense) =>
          sum + expense.amount,
        0
      )
    );

  changeTab(
    event: CustomEvent
  ): void {
    this.selectedTab.set(
      event.detail.value
    );
  }

 editIncome(
  transaction: Transaction
): void {
  console.log(transaction);
}

  editExpense(
    expense: Expense
  ): void {
    console.log(expense);
  }

  createMovement(): void {
    console.log(
      'new movement'
    );
  }
}