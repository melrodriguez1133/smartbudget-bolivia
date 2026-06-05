import { Currency } from './currency.type';

export interface ExchangeRate {
  from: Currency;

  to: Currency;

  rate: number;

  updatedAt: string;

  fromCurrency: Currency;

  toCurrency: Currency;
}