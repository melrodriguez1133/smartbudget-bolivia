import { Currency } from './currency.type';

export interface Debt {
  id: string;

  creditor: string;

  description: string;

  originalAmount: number;

  pendingAmount: number;

  currency: Currency;

  createdAt: string;
}