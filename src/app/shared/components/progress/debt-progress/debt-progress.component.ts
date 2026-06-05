import {
  Component,
  computed,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonIcon,
} from '@ionic/angular/standalone';

import { Debt } from '../../../../../models/debt.interface';

@Component({
  selector: 'app-debt-progress',
  standalone: true,
  imports: [
    CommonModule,
    IonIcon,
  ],
  templateUrl:
    './debt-progress.component.html',
  styleUrls: [
    './debt-progress.component.scss',
  ],
})
export class DebtProgressComponent {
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

      return Math.min(
        Math.round(
          (this.paidAmount() * 100) /
            debt.originalAmount
        ),
        100
      );
    });

  readonly isCompleted =
    computed(() =>
      this.progress() >= 100
    );
}