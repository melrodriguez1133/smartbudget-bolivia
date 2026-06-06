import { Component, computed, signal } from '@angular/core';

import { IonIcon,IonContent, IonHeader, IonToolbar } from '@ionic/angular/standalone';

import { AppHeaderComponent } from '../../shared/components/layout/app-header/app-header.component';
import { AppPageTitleComponent } from '../../shared/components/layout/app-page-title/app-page-title.component';
import { DebtSummaryCardComponent } from '../../shared/components/debts/debt-summary-card/debt-summary-card.component';
import { DebtItemComponent } from '../../shared/components/financial/debt-item/debt-item.component';
import { FixedExpenseCardComponent } from '../../shared/components/commitments/fixed-expense-card/fixed-expense-card.component';
import { InstallmentCardComponent } from '../../shared/components/commitments/installment-card/installment-card.component';
import { CommitmentItemComponent } from '../../shared/components/financial/commitment-item/commitment-item.component';
import { AppEmptyStateComponent } from '../../shared/components/layout/app-empty-state/app-empty-state.component';

import { Debt } from '../../../models/debt.interface';
import { FixedExpense } from '../../../models/fixed-expense.interface';
import { Installment } from '../../../models/installment.interface';
import { RouterLink } from '@angular/router';
import { BottomNavigationComponent } from '../../shared/components/bottom-navigation/bottom-navigation.component';
@Component({
  selector: 'app-commitments',
  standalone: true,
  imports: [IonIcon, IonToolbar, IonHeader, 
    IonContent,
    RouterLink,
    AppHeaderComponent,
    AppPageTitleComponent,
    DebtSummaryCardComponent,
    DebtItemComponent,
    FixedExpenseCardComponent,
    InstallmentCardComponent,
    CommitmentItemComponent,
    AppEmptyStateComponent,
    BottomNavigationComponent,
  ],
  templateUrl: './commitments.page.html',
  styleUrls: ['./commitments.page.scss'],
})
export class CommitmentsPage {
  readonly debts = signal<Debt[]>([
    {
      id: '1',
      creditor: 'Banco Unión',
      description: 'Préstamo personal',
      originalAmount: 15000,
      pendingAmount: 8200,
      currency: 'BOB',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      creditor: 'Familiar',
      description: 'Préstamo familiar',
      originalAmount: 5000,
      pendingAmount: 1800,
      currency: 'BOB',
      createdAt: new Date().toISOString(),
    },
  ]);

  readonly fixedExpenses = signal<FixedExpense[]>([
    {
      id: '1',
      description: 'Internet',
      amount: 250,
      currency: 'BOB',
      dueDay: 10,
      active: true,
    },
    {
      id: '2',
      description: 'Electricidad',
      amount: 180,
      currency: 'BOB',
      dueDay: 15,
      active: true,
    },
  ]);

  readonly installments = signal<Installment[]>([
    {
      id: '1',
      description: 'Laptop',
      amountPerMonth: 600,
      currency: 'BOB',
      totalAmount: 7200,
      paidMonths: 5,
      startDate: '2026-01-01',
      monthlyAmount: 600,
      pendingAmount: 4200,
      totalMonths: 12,
    },
  ]);

  readonly totalDebt = computed(() =>
    this.debts().reduce(
      (total, debt) =>
        total + debt.originalAmount,
      0
    )
  );

  readonly pendingDebt = computed(() =>
    this.debts().reduce(
      (total, debt) =>
        total + debt.pendingAmount,
      0
    )
  );

  openDebt(
    debt: Debt
  ): void {
    console.log(debt);
  }

  openFixedExpense(
    expense: FixedExpense
  ): void {
    console.log(expense);
  }

  openInstallment(
    installment: Installment
  ): void {
    console.log(installment);
  }

  createCommitment(): void {
    console.log(
      'create commitment'
    );
  }
}