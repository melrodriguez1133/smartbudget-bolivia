import { Injectable, computed, signal } from '@angular/core';

import { Currency } from '../../../models/currency.type';
import { ExchangeRate } from '../../../models/exchange-rate.interface';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class ExchangeRateService {
  private readonly STORAGE_KEY = 'exchange-rates';

  private readonly exchangeRatesSignal = signal<ExchangeRate[]>([]);

  readonly exchangeRates =
    this.exchangeRatesSignal.asReadonly();

  readonly lastUpdated = computed(() => {
    const rates = this.exchangeRates();

    if (rates.length === 0) {
      return null;
    }

    return rates[0].updatedAt;
  });

  constructor(
    private readonly storageService: StorageService
  ) {}

  async initialize(): Promise<void> {
    const rates =
      (await this.storageService.getItem<
        ExchangeRate[]
      >(this.STORAGE_KEY)) ?? [];

    if (rates.length > 0) {
      this.exchangeRatesSignal.set(rates);
      return;
    }

    await this.loadDefaultRates();
  }

  async saveRates(
    rates: ExchangeRate[]
  ): Promise<void> {
    this.exchangeRatesSignal.set(rates);

    await this.persist();
  }

  async updateRate(
    from: Currency,
    to: Currency,
    rate: number
  ): Promise<void> {
    const updatedAt =
      new Date().toISOString();

    const rates = [...this.exchangeRates()];

    const index = rates.findIndex(
      (item) =>
        item.from === from &&
        item.to === to
    );

    if (index >= 0) {
      rates[index] = {
        from,
        to,
        rate,
        updatedAt,
      };
    } else {
      rates.push({
        from,
        to,
        rate,
        updatedAt,
      });
    }

    this.exchangeRatesSignal.set(rates);

    await this.persist();
  }

  getRate(
    from: Currency,
    to: Currency
  ): number {
    if (from === to) {
      return 1;
    }

    const rate = this.exchangeRates().find(
      (item) =>
        item.from === from &&
        item.to === to
    );

    return rate?.rate ?? 1;
  }

  convert(
    amount: number,
    from: Currency,
    to: Currency
  ): number {
    const rate = this.getRate(
      from,
      to
    );

    return Number(
      (amount * rate).toFixed(2)
    );
  }

  async resetToDefault(): Promise<void> {
    await this.loadDefaultRates();
  }

  async clear(): Promise<void> {
    this.exchangeRatesSignal.set([]);

    await this.storageService.removeItem(
      this.STORAGE_KEY
    );
  }

  private async loadDefaultRates(): Promise<void> {
    const updatedAt =
      new Date().toISOString();

    const defaultRates: ExchangeRate[] = [
      {
        from: 'BOB',
        to: 'USD',
        rate: 0.145,
        updatedAt,
      },
      {
        from: 'USD',
        to: 'BOB',
        rate: 6.91,
        updatedAt,
      },
      {
        from: 'BOB',
        to: 'EUR',
        rate: 0.127,
        updatedAt,
      },
      {
        from: 'EUR',
        to: 'BOB',
        rate: 7.87,
        updatedAt,
      },
      {
        from: 'USD',
        to: 'EUR',
        rate: 0.88,
        updatedAt,
      },
      {
        from: 'EUR',
        to: 'USD',
        rate: 1.14,
        updatedAt,
      },
    ];

    this.exchangeRatesSignal.set(
      defaultRates
    );

    await this.persist();
  }

  private async persist(): Promise<void> {
    await this.storageService.setItem(
      this.STORAGE_KEY,
      this.exchangeRates()
    );
  }
}