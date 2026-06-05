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
  IonProgressBar,
  IonBadge,
} from '@ionic/angular/standalone';

import { Installment } from '../../../../../models/installment.interface';

@Component({
  selector: 'app-installment-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
    IonProgressBar,
    IonBadge,
  ],
  templateUrl:
    './installment-card.component.html',
  styleUrls: [
    './installment-card.component.scss',
  ],
})
export class InstallmentCardComponent {
  readonly installment =
    input.required<Installment>();

  readonly currency =
    input('BOB');

  readonly progress =
    computed(() => {
      const item =
        this.installment();

      if (
        item.totalMonths === 0
      ) {
        return 0;
      }

      return (
        item.paidMonths /
        item.totalMonths
      );
    });

  readonly progressPercentage =
    computed(() =>
      Math.round(
        this.progress() * 100
      )
    );

  readonly remainingMonths =
    computed(() => {
      const item =
        this.installment();

      return (
        item.totalMonths -
        item.paidMonths
      );
    });

  readonly remainingAmount =
    computed(() => {
      const item =
        this.installment();

      return (
        this.remainingMonths() *
        item.amountPerMonth
      );
    });

  readonly completed =
    computed(() => {
      const item =
        this.installment();

      return (
        item.paidMonths >=
        item.totalMonths
      );
    });
}