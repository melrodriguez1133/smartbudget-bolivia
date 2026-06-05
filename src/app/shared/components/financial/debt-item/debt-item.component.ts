import {
  Component,
  computed,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonIcon,
  IonBadge,
} from '@ionic/angular/standalone';

import { Debt } from '../../../../../models/debt.interface';

@Component({
  selector: 'app-debt-item',
  standalone: true,
  imports: [
    CommonModule,
    IonIcon,
    IonBadge,
  ],
  templateUrl:
    './debt-item.component.html',
  styleUrls: [
    './debt-item.component.scss',
  ],
})
export class DebtItemComponent {
  readonly debt =
    input.required<Debt>();

  readonly currency =
    input('BOB');

  readonly selected =
    output<Debt>();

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

      return Math.round(
        (this.paidAmount() * 100) /
          debt.originalAmount
      );
    });

  readonly status =
    computed(() => {
      const debt =
        this.debt();

      if (
        debt.pendingAmount <= 0
      ) {
        return 'paid';
      }

      if (
        this.progress() >= 50
      ) {
        return 'active';
      }

      return 'pending';
    });

  onSelect(): void {
    this.selected.emit(
      this.debt()
    );
  }
}