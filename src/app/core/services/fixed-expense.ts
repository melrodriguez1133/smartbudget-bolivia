import { Injectable, computed, signal } from '@angular/core';
import { v4 as uuid } from 'uuid';

import { FixedExpense } from '../../../models/fixed-expense.interface';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class FixedExpenseService {
  private readonly STORAGE_KEY = 'fixed-expenses';

  private readonly fixedExpensesSignal = signal<FixedExpense[]>([]);

  readonly fixedExpenses = this.fixedExpensesSignal.asReadonly();

  readonly activeFixedExpenses = computed(() =>
    this.fixedExpenses().filter((expense) => expense.active)
  );

  readonly totalMonthlyFixedExpenses = computed(() =>
    this.activeFixedExpenses().reduce(
      (total, expense) => total + expense.amount,
      0
    )
  );

  constructor(
    private readonly storageService: StorageService
  ) {}

  async initialize(): Promise<void> {
    const fixedExpenses =
      (await this.storageService.getItem<FixedExpense[]>(
        this.STORAGE_KEY
      )) ?? [];

    this.fixedExpensesSignal.set(fixedExpenses);
  }

  async create(
    fixedExpense: Omit<FixedExpense, 'id' | 'createdAt'>
  ): Promise<void> {
    const newFixedExpense: FixedExpense = {
      ...fixedExpense,
      id: uuid(),
      createdAt: new Date().toISOString(),
    };

    this.fixedExpensesSignal.update((items) => [
      ...items,
      newFixedExpense,
    ]);

    await this.persist();
  }

  async update(
    fixedExpense: FixedExpense
  ): Promise<void> {
    this.fixedExpensesSignal.update((items) =>
      items.map((item) =>
        item.id === fixedExpense.id
          ? fixedExpense
          : item
      )
    );

    await this.persist();
  }

  async delete(id: string): Promise<void> {
    this.fixedExpensesSignal.update((items) =>
      items.filter((item) => item.id !== id)
    );

    await this.persist();
  }

  async toggleActive(id: string): Promise<void> {
    this.fixedExpensesSignal.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              active: !item.active,
            }
          : item
      )
    );

    await this.persist();
  }

  getById(id: string): FixedExpense | undefined {
    return this.fixedExpenses().find(
      (item) => item.id === id
    );
  }

  getUpcoming(
    currentDay: number
  ): FixedExpense[] {
    return this.activeFixedExpenses()
      .filter(
        (expense) => expense.dueDay >= currentDay
      )
      .sort((a, b) => a.dueDay - b.dueDay);
  }

  async clear(): Promise<void> {
    this.fixedExpensesSignal.set([]);

    await this.storageService.removeItem(
      this.STORAGE_KEY
    );
  }

  private async persist(): Promise<void> {
    await this.storageService.setItem(
      this.STORAGE_KEY,
      this.fixedExpenses()
    );
  }
}