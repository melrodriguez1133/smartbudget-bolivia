import {
  Component,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonIcon,
} from '@ionic/angular/standalone';

import { Currency } from '../../../../../models/currency.type';

@Component({
  selector: 'app-currency-settings',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonIcon,
  ],
  templateUrl:
    './currency-settings.component.html',
  styleUrls: [
    './currency-settings.component.scss',
  ],
})
export class CurrencySettingsComponent {
  readonly selectedCurrency =
    input<Currency>('BOB');

  readonly currencyChanged =
    output<Currency>();

  onCurrencyChange(
    event: CustomEvent
  ): void {
    this.currencyChanged.emit(
      event.detail.value
    );
  }
}