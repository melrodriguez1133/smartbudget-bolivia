import { Currency } from './currency.type';

export interface SavingsGoal {
  id: string;

  name: string;

  description?: string;

  targetAmount: number;

  currentAmount: number;

  currency: Currency;

  targetDate?: string;

  createdAt: string;
}