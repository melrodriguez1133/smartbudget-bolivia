import { Currency } from './currency.type';

export interface Expense {
  id: string;
  description: string;
  amount: number;
  currency: Currency;
  category: string;
  date: string;
}