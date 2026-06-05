import { Currency } from './currency.type';

export interface Installment {
  id: string;

  description: string;

  amountPerMonth: number;

  currency: Currency;

  totalAmount: number;

  paidMonths: number;

  startDate: string;

  monthlyAmount: number;

  pendingAmount: number;

  totalMonths: number;

}