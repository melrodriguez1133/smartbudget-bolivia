import {
  Component,
  computed,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';

import {
  IonInput,
  IonItem,
  IonLabel,
  IonText,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-amount-input',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonInput,
    IonItem,
    IonLabel,
    IonText,
  ],
  templateUrl:
    './amount-input.component.html',
  styleUrls: [
    './amount-input.component.scss',
  ],
})
export class AmountInputComponent {
  readonly label =
    input('Monto');

  readonly placeholder =
    input('0.00');

  readonly currency =
    input('BOB');

  readonly required =
    input(false);

  readonly control =
    input.required<FormControl>();

  readonly amountChanged =
    output<number>();

  readonly hasError =
    computed(() => {
      const control =
        this.control();

      return (
        control.invalid &&
        (control.dirty ||
          control.touched)
      );
    });

  onInput(
    event: Event
  ): void {
    const target =
      event.target as HTMLIonInputElement;

    const value = Number(
      target.value
    );

    this.amountChanged.emit(
      value
    );
  }
}