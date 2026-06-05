import {
  Pipe,
  PipeTransform,
} from '@angular/core';

import { Currency } from '../../../models/currency.type';

@Pipe({
  name: 'currencyFormat',
  standalone: true,
})
export class CurrencyFormatPipe
  implements PipeTransform
{
  transform(
    amount: number | null | undefined,
    currency: Currency = 'BOB'
  ): string {
    const value =
      amount ?? 0;

    const locale =
      this.getLocale(
        currency
      );

    const formatter =
      new Intl.NumberFormat(
        locale,
        {
          style: 'currency',
          currency,
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      );

    return formatter.format(
      value
    );
  }

  private getLocale(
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