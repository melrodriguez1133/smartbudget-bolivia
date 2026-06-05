import {
  Component,
  computed,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonIcon,
} from '@ionic/angular/standalone';

import { Debt } from '../../../../../models/debt.interface';

@Component({
  selector: 'app-debt-payment-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
 templateUrl: './debt-payment-form.component.html',
  styleUrl: './debt-payment-form.component.scss'
})
export class DebtPaymentCardComponent {
  readonly debt =
    input.required<Debt>();

  readonly currency =
    input('BOB');

  readonly paidAmount =
    computed(() => {
      const debt =
        this.debt();

      return (
        debt.originalAmount -
        debt.pendingAmount
      );
    });

  readonly progress =
    computed(() => {
      const debt =
        this.debt();

      if (
        debt.originalAmount === 0
      ) {
        return 0;
      }

      return (
        this.paidAmount() /
        debt.originalAmount
      );
    });

  readonly progressPercentage =
    computed(() =>
      Math.round(
        this.progress() * 100
      )
    );
}