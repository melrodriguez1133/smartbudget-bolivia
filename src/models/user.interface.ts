import { Currency } from './currency.type';

export interface User {
  id: string;
  name: string;
  email?: string;
  mainCurrency: Currency;
  createdAt: string;
}