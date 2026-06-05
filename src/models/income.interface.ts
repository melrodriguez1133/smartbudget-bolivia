import { Currency } from './currency.type';

export interface Income {
  id: string;
  description: string;
  amount: number;
  currency: Currency;
  date: string;
  recurring: boolean;
  category: string;
}