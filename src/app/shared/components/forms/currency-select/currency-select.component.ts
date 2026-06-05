import {
  Component,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';

import {
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonText,
} from '@ionic/angular/standalone';

import { Currency } from '../../../../../models/currency.type';

@Component({
  selector: 'app-currency-select',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonText,
  ],
  templateUrl:
    './currency-select.component.html',
  styleUrls: [
    './currency-select.component.scss',
  ],
})
export class CurrencySelectComponent {
  readonly label =
    input('Moneda');

  readonly control =
    input.required<FormControl>();

  readonly currencies =
    input<Currency[]>([
      'BOB',
      'USD',
      'EUR',
    ]);

  readonly currencyChanged =
    output<Currency>();

  onChange(
    event: CustomEvent
  ): void {
    this.currencyChanged.emit(
      event.detail.value
    );
  }
}