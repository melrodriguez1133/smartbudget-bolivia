import { Income } from '../../../models/income.interface';
import { Expense } from '../../../models/expense.interface';
import { FixedExpense } from '../../../models/fixed-expense.interface';
import { Installment } from '../../../models/installment.interface';
import { Debt } from '../../../models/debt.interface';
import { SavingsGoal } from '../../../models/savings-goal.interface';

export class FinancialUtils {
  static totalIncome(
    incomes: Income[]
  ): number {
    return incomes.reduce(
      (sum, item) =>
        sum + item.amount,
      0
    );
  }

  static totalExpenses(
    expenses: Expense[]
  ): number {
    return expenses.reduce(
      (sum, item) =>
        sum + item.amount,
      0
    );
  }

  static totalFixedExpenses(
    expenses: FixedExpense[]
  ): number {
    return expenses.reduce(
      (sum, item) =>
        sum + item.amount,
      0
    );
  }

  static totalInstallments(
    installments: Installment[]
  ): number {
    return installments.reduce(
      (sum, item) =>
        sum +
        item.monthlyAmount,
      0
    );
  }

  static totalDebt(
    debts: Debt[]
  ): number {
    return debts.reduce(
      (sum, item) =>
        sum +
        item.pendingAmount,
      0
    );
  }

  static totalSavings(
    goals: SavingsGoal[]
  ): number {
    return goals.reduce(
      (sum, item) =>
        sum +
        item.currentAmount,
      0
    );
  }

  static availableBalance(
    incomes: Income[],
    expenses: Expense[],
    fixedExpenses: FixedExpense[],
    installments: Installment[],
    debts: Debt[]
  ): number {
    const income =
      this.totalIncome(
        incomes
      );

    const variableExpenses =
      this.totalExpenses(
        expenses
      );

    const fixed =
      this.totalFixedExpenses(
        fixedExpenses
      );

    const installmentTotal =
      this.totalInstallments(
        installments
      );

    const debtTotal =
      this.totalDebt(
        debts
      );

    return (
      income -
      variableExpenses -
      fixed -
      installmentTotal -
      debtTotal
    );
  }

  static savingsProgress(
    currentAmount: number,
    targetAmount: number
  ): number {
    if (
      targetAmount <= 0
    ) {
      return 0;
    }

    return Math.min(
      Math.round(
        (currentAmount *
          100) /
          targetAmount
      ),
      100
    );
  }

  static debtProgress(
    originalAmount: number,
    pendingAmount: number
  ): number {
    if (
      originalAmount <= 0
    ) {
      return 0;
    }

    return Math.min(
      Math.round(
        ((originalAmount -
          pendingAmount) *
          100) /
          originalAmount
      ),
      100
    );
  }

  static remainingGoalAmount(
    currentAmount: number,
    targetAmount: number
  ): number {
    return Math.max(
      targetAmount -
        currentAmount,
      0
    );
  }
}