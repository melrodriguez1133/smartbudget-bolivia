import { Injectable, computed } from '@angular/core';

import { IncomeService } from './income';
import { ExpenseService } from './expense';
import { FixedExpenseService } from './fixed-expense';
import { InstallmentService } from './installment';
import { DebtService } from './debt';
import { SavingsService } from './savings';

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  totalFixedExpenses: number;
  totalInstallments: number;
  totalDebt: number;
  totalSavings: number;
  availableBalance: number;
}

export interface UpcomingCommitment {
  id: string;
  description: string;
  amount: number;
  type:
    | 'fixed-expense'
    | 'installment'
    | 'debt';
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  readonly financialSummary = computed<FinancialSummary>(
    () => {
      const totalIncome =
        this.incomeService.totalIncome();

      const totalExpenses =
        this.expenseService.totalExpenses();

      const totalFixedExpenses =
        this.fixedExpenseService.totalMonthlyFixedExpenses();

      const totalInstallments =
        this.installmentService.totalMonthlyInstallments();

      const totalDebt =
        this.debtService.totalDebt();

      const totalSavings =
        this.savingsService.totalSavings();

      const availableBalance =
        totalIncome -
        totalExpenses -
        totalFixedExpenses -
        totalInstallments;

      return {
        totalIncome,
        totalExpenses,
        totalFixedExpenses,
        totalInstallments,
        totalDebt,
        totalSavings,
        availableBalance,
      };
    }
  );

  readonly upcomingCommitments = computed<
    UpcomingCommitment[]
  >(() => {
    const commitments: UpcomingCommitment[] = [];

    this.fixedExpenseService
      .activeFixedExpenses()
      .forEach((expense) => {
        commitments.push({
          id: expense.id,
          description:
            expense.description,
          amount: expense.amount,
          type: 'fixed-expense',
        });
      });

    this.installmentService
      .activeInstallments()
      .forEach((installment) => {
        commitments.push({
          id: installment.id,
          description:
            installment.description,
          amount:
            installment.amountPerMonth,
          type: 'installment',
        });
      });

    this.debtService
      .activeDebts()
      .forEach((debt) => {
        commitments.push({
          id: debt.id,
          description:
            debt.description,
          amount: debt.pendingAmount,
          type: 'debt',
        });
      });

    return commitments;
  });

  constructor(
    private readonly incomeService: IncomeService,
    private readonly expenseService: ExpenseService,
    private readonly fixedExpenseService: FixedExpenseService,
    private readonly installmentService: InstallmentService,
    private readonly debtService: DebtService,
    private readonly savingsService: SavingsService
  ) {}

  async initialize(): Promise<void> {
    await Promise.all([
      this.incomeService.initialize(),
      this.expenseService.initialize(),
      this.fixedExpenseService.initialize(),
      this.installmentService.initialize(),
      this.debtService.initialize(),
      this.savingsService.initialize(),
    ]);
  }
}