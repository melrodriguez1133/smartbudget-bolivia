import { Injectable, computed, signal } from '@angular/core';
import { v4 as uuid } from 'uuid';

import { Debt } from '../../../models/debt.interface';
import { DebtPayment } from '../../../models/debt-payment.interface';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class DebtService {
  private readonly DEBTS_KEY = 'debts';
  private readonly PAYMENTS_KEY = 'debt-payments';

  private readonly debtsSignal = signal<Debt[]>([]);
  private readonly paymentsSignal = signal<DebtPayment[]>([]);

  readonly debts = this.debtsSignal.asReadonly();
  readonly payments = this.paymentsSignal.asReadonly();

  readonly activeDebts = computed(() =>
    this.debts().filter(
      (debt) => debt.pendingAmount > 0
    )
  );

  readonly totalDebt = computed(() =>
    this.activeDebts().reduce(
      (total, debt) => total + debt.pendingAmount,
      0
    )
  );

  constructor(
    private readonly storageService: StorageService
  ) {}

  async initialize(): Promise<void> {
    const debts =
      (await this.storageService.getItem<Debt[]>(
        this.DEBTS_KEY
      )) ?? [];

    const payments =
      (await this.storageService.getItem<
        DebtPayment[]
      >(this.PAYMENTS_KEY)) ?? [];

    this.debtsSignal.set(debts);
    this.paymentsSignal.set(payments);
  }

  async create(
    debt: Omit<
      Debt,
      'id' | 'createdAt' | 'pendingAmount'
    >
  ): Promise<void> {
    const newDebt: Debt = {
      ...debt,
      id: uuid(),
      pendingAmount: debt.originalAmount,
      createdAt: new Date().toISOString(),
    };

    this.debtsSignal.update((items) => [
      ...items,
      newDebt,
    ]);

    await this.persistDebts();
  }

  async update(debt: Debt): Promise<void> {
    this.debtsSignal.update((items) =>
      items.map((item) =>
        item.id === debt.id ? debt : item
      )
    );

    await this.persistDebts();
  }

  async delete(id: string): Promise<void> {
    this.debtsSignal.update((items) =>
      items.filter((item) => item.id !== id)
    );

    this.paymentsSignal.update((items) =>
      items.filter(
        (payment) => payment.debtId !== id
      )
    );

    await this.persistDebts();
    await this.persistPayments();
  }

  async registerPayment(
    debtId: string,
    amount: number,
    notes?: string
  ): Promise<void> {
    const debt = this.getById(debtId);

    if (!debt) {
      throw new Error('Debt not found');
    }

    const paymentAmount = Math.min(
      amount,
      debt.pendingAmount
    );

    const payment: DebtPayment = {
      id: uuid(),
      debtId,
      amount: paymentAmount,
      date: new Date().toISOString(),
      notes,
    };

    this.paymentsSignal.update((items) => [
      ...items,
      payment,
    ]);

    this.debtsSignal.update((items) =>
      items.map((item) =>
        item.id === debtId
          ? {
              ...item,
              pendingAmount:
                item.pendingAmount -
                paymentAmount,
            }
          : item
      )
    );

    await this.persistPayments();
    await this.persistDebts();
  }

  getById(id: string): Debt | undefined {
    return this.debts().find(
      (item) => item.id === id
    );
  }

  getPaymentsByDebtId(
    debtId: string
  ): DebtPayment[] {
    return this.payments()
      .filter(
        (payment) => payment.debtId === debtId
      )
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      );
  }

  getPaidAmount(debtId: string): number {
    return this.getPaymentsByDebtId(
      debtId
    ).reduce(
      (total, payment) =>
        total + payment.amount,
      0
    );
  }

  getProgressPercentage(
    debtId: string
  ): number {
    const debt = this.getById(debtId);

    if (!debt) {
      return 0;
    }

    const paidAmount =
      debt.originalAmount -
      debt.pendingAmount;

    return (
      (paidAmount * 100) /
      debt.originalAmount
    );
  }

  async clear(): Promise<void> {
    this.debtsSignal.set([]);
    this.paymentsSignal.set([]);

    await this.storageService.removeItem(
      this.DEBTS_KEY
    );

    await this.storageService.removeItem(
      this.PAYMENTS_KEY
    );
  }

  private async persistDebts(): Promise<void> {
    await this.storageService.setItem(
      this.DEBTS_KEY,
      this.debts()
    );
  }

  private async persistPayments(): Promise<void> {
    await this.storageService.setItem(
      this.PAYMENTS_KEY,
      this.payments()
    );
  }
}