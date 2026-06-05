import { Currency } from '../../../models/currency.type';
import { ExchangeRate } from '../../../models/exchange-rate.interface';

export class CurrencyUtils {
  static format(
    amount: number,
    currency: Currency
  ): string {
    return new Intl.NumberFormat(
      this.getLocale(currency),
      {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    ).format(amount);
  }

  static convert(
    amount: number,
    from: Currency,
    to: Currency,
    rates: ExchangeRate[]
  ): number {
    if (from === to) {
      return amount;
    }

    const rate = rates.find(
      r =>
        r.fromCurrency === from &&
        r.toCurrency === to
    );

    if (!rate) {
      return amount;
    }

    return Number(
      (
        amount * rate.rate
      ).toFixed(2)
    );
  }

  static getSymbol(
    currency: Currency
  ): string {
    switch (currency) {
      case 'USD':
        return '$';

      case 'EUR':
        return '€';

      case 'BOB':
      default:
        return 'Bs';
    }
  }

  private static getLocale(
    currency: Currency
  ): string {
    switch (currency) {
      case 'USD':
        return 'en-US';

      case 'EUR':
        return 'es-ES';

      case 'BOB':
      default:
        return 'es-BO';
    }
  }
}