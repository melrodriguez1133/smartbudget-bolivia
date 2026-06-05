import { Injectable, computed, signal } from '@angular/core';
import { v4 as uuid } from 'uuid';

import { Income } from '../../../models/income.interface';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class IncomeService {
  private readonly STORAGE_KEY = 'incomes';

  private readonly incomesSignal = signal<Income[]>([]);

  readonly incomes = this.incomesSignal.asReadonly();

  readonly totalIncome = computed(() =>
    this.incomes().reduce((total, income) => total + income.amount, 0)
  );

  constructor(private readonly storageService: StorageService) {}

  async initialize(): Promise<void> {
    const incomes =
      (await this.storageService.getItem<Income[]>(this.STORAGE_KEY)) ?? [];

    this.incomesSignal.set(incomes);
  }

  async create(
    income: Omit<Income, 'id' | 'createdAt'>
  ): Promise<void> {
    const newIncome: Income = {
      ...income,
      id: uuid(),
      createdAt: new Date().toISOString(),
    };

    const updatedIncomes = [...this.incomes(), newIncome];

    this.incomesSignal.set(updatedIncomes);

    await this.persist();
  }

  async update(income: Income): Promise<void> {
    const updatedIncomes = this.incomes().map((item) =>
      item.id === income.id ? income : item
    );

    this.incomesSignal.set(updatedIncomes);

    await this.persist();
  }

  async delete(id: string): Promise<void> {
    const updatedIncomes = this.incomes().filter(
      (income) => income.id !== id
    );

    this.incomesSignal.set(updatedIncomes);

    await this.persist();
  }

  getById(id: string): Income | undefined {
    return this.incomes().find((income) => income.id === id);
  }

  getRecurring(): Income[] {
    return this.incomes().filter((income) => income.recurring);
  }

  async clear(): Promise<void> {
    this.incomesSignal.set([]);

    await this.storageService.removeItem(this.STORAGE_KEY);
  }

  private async persist(): Promise<void> {
    await this.storageService.setItem(
      this.STORAGE_KEY,
      this.incomes()
    );
  }
}