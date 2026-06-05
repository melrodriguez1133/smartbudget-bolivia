import { Injectable, computed, signal } from '@angular/core';
import { v4 as uuid } from 'uuid';

import { Expense } from '../../../models/expense.interface';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private readonly STORAGE_KEY = 'expenses';

  private readonly expensesSignal = signal<Expense[]>([]);

  readonly expenses = this.expensesSignal.asReadonly();

  readonly totalExpenses = computed(() =>
    this.expenses().reduce(
      (total, expense) => total + expense.amount,
      0
    )
  );

  constructor(
    private readonly storageService: StorageService
  ) {}

  async initialize(): Promise<void> {
    const expenses =
      (await this.storageService.getItem<Expense[]>(
        this.STORAGE_KEY
      )) ?? [];

    this.expensesSignal.set(expenses);
  }

  async create(
    expense: Omit<Expense, 'id' | 'createdAt'>
  ): Promise<void> {
    const newExpense: Expense = {
      ...expense,
      id: uuid(),
      createdAt: new Date().toISOString(),
    };

    const updatedExpenses = [
      ...this.expenses(),
      newExpense,
    ];

    this.expensesSignal.set(updatedExpenses);

    await this.persist();
  }

  async update(expense: Expense): Promise<void> {
    const updatedExpenses = this.expenses().map(
      (item) =>
        item.id === expense.id ? expense : item
    );

    this.expensesSignal.set(updatedExpenses);

    await this.persist();
  }

  async delete(id: string): Promise<void> {
    const updatedExpenses = this.expenses().filter(
      (expense) => expense.id !== id
    );

    this.expensesSignal.set(updatedExpenses);

    await this.persist();
  }

  getById(id: string): Expense | undefined {
    return this.expenses().find(
      (expense) => expense.id === id
    );
  }

  getByCategory(category: string): Expense[] {
    return this.expenses().filter(
      (expense) => expense.category === category
    );
  }

  getByDateRange(
    startDate: string,
    endDate: string
  ): Expense[] {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();

    return this.expenses().filter((expense) => {
      const expenseDate = new Date(
        expense.date
      ).getTime();

      return (
        expenseDate >= start &&
        expenseDate <= end
      );
    });
  }

  async clear(): Promise<void> {
    this.expensesSignal.set([]);

    await this.storageService.removeItem(
      this.STORAGE_KEY
    );
  }

  private async persist(): Promise<void> {
    await this.storageService.setItem(
      this.STORAGE_KEY,
      this.expenses()
    );
  }
}