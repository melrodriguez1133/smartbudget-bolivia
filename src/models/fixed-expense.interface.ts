import { Currency } from './currency.type';

export interface FixedExpense {
  id: string;
  description: string;
  amount: number;
  currency: Currency;

  /**
   * Día del mes
   * Ejemplo: 5, 15, 30
   */
  dueDay: number;

  active: boolean;

}