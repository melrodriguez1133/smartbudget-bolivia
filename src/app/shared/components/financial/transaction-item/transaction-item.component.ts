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

import { Income } from '../../../../../models/income.interface';
import { Expense } from '../../../../../models/expense.interface';

export type Transaction =
  | Income
  | Expense;

@Component({
  selector: 'app-transaction-item',
  standalone: true,
  imports: [
    CommonModule,
    IonIcon,
    IonBadge,
  ],
  templateUrl:
    './transaction-item.component.html',
  styleUrls: [
    './transaction-item.component.scss',
  ],
})
export class TransactionItemComponent {
  readonly transaction =
    input.required<Transaction>();

  readonly type =
    input<'income' | 'expense'>();

  readonly currency =
    input('BOB');

  readonly selected =
    output<Transaction>();

  readonly icon =
    computed(() => {
      if (this.type() === 'income') {
        return 'trending-up-outline';
      }

      return 'trending-down-outline';
    });

  readonly badgeText =
    computed(() => {
      if (this.type() === 'income') {
        return 'Ingreso';
      }

      return 'Gasto';
    });

  readonly amountClass =
    computed(() => {
      return this.type() === 'income'
        ? 'income'
        : 'expense';
    });

  onSelect(): void {
    this.selected.emit(
      this.transaction()
    );
  }
}