import { Injectable, computed, signal } from '@angular/core';
import { v4 as uuid } from 'uuid';

import { Installment } from '../../../models/installment.interface';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class InstallmentService {
  private readonly STORAGE_KEY = 'installments';

  private readonly installmentsSignal = signal<Installment[]>([]);

  readonly installments = this.installmentsSignal.asReadonly();

  readonly activeInstallments = computed(() =>
    this.installments().filter(
      (installment) =>
        installment.paidMonths <
        installment.totalMonths
    )
  );

  readonly totalMonthlyInstallments = computed(() =>
    this.activeInstallments().reduce(
      (total, installment) =>
        total + installment.amountPerMonth,
      0
    )
  );

  constructor(
    private readonly storageService: StorageService
  ) {}

  async initialize(): Promise<void> {
    const installments =
      (await this.storageService.getItem<
        Installment[]
      >(this.STORAGE_KEY)) ?? [];

    this.installmentsSignal.set(installments);
  }

  async create(
    installment: Omit<
      Installment,
      'id' | 'createdAt'
    >
  ): Promise<void> {
    const newInstallment: Installment = {
      ...installment,
      id: uuid(),
      createdAt: new Date().toISOString(),
    };

    this.installmentsSignal.update((items) => [
      ...items,
      newInstallment,
    ]);

    await this.persist();
  }

  async update(
    installment: Installment
  ): Promise<void> {
    this.installmentsSignal.update((items) =>
      items.map((item) =>
        item.id === installment.id
          ? installment
          : item
      )
    );

    await this.persist();
  }

  async delete(id: string): Promise<void> {
    this.installmentsSignal.update((items) =>
      items.filter((item) => item.id !== id)
    );

    await this.persist();
  }

  async registerPayment(
    id: string
  ): Promise<void> {
    this.installmentsSignal.update((items) =>
      items.map((item) => {
        if (item.id !== id) {
          return item;
        }

        return {
          ...item,
          paidMonths: Math.min(
            item.paidMonths + 1,
            item.totalMonths
          ),
        };
      })
    );

    await this.persist();
  }

  getById(
    id: string
  ): Installment | undefined {
    return this.installments().find(
      (item) => item.id === id
    );
  }

  getRemainingMonths(
    installment: Installment
  ): number {
    return (
      installment.totalMonths -
      installment.paidMonths
    );
  }

  getRemainingAmount(
    installment: Installment
  ): number {
    return (
      this.getRemainingMonths(installment) *
      installment.amountPerMonth
    );
  }

  getCompletionPercentage(
    installment: Installment
  ): number {
    if (
      installment.totalMonths === 0
    ) {
      return 0;
    }

    return (
      (installment.paidMonths * 100) /
      installment.totalMonths
    );
  }

  async clear(): Promise<void> {
    this.installmentsSignal.set([]);

    await this.storageService.removeItem(
      this.STORAGE_KEY
    );
  }

  private async persist(): Promise<void> {
    await this.storageService.setItem(
      this.STORAGE_KEY,
      this.installments()
    );
  }
}