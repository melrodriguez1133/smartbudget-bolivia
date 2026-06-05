import {
  Component,
  computed,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonBadge,
  IonIcon,
} from '@ionic/angular/standalone';

import { FixedExpense } from '../../../../../models/fixed-expense.interface';

@Component({
  selector: 'app-fixed-expense-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonBadge,
    IonIcon,
  ],
  templateUrl:
    './fixed-expense-card.component.html',
  styleUrls: [
    './fixed-expense-card.component.scss',
  ],
})
export class FixedExpenseCardComponent {
  readonly fixedExpense =
    input.required<FixedExpense>();

  readonly currency =
    input('BOB');

  readonly dueStatus = computed(() => {
    const day =
      this.fixedExpense().dueDay;

    if (day <= 5) {
      return 'Próximo';
    }

    if (day <= 15) {
      return 'Pendiente';
    }

    return 'Programado';
  });

  readonly statusClass =
    computed(() => {
      const day =
        this.fixedExpense().dueDay;

      if (day <= 5) {
        return 'danger';
      }

      if (day <= 15) {
        return 'warning';
      }

      return 'success';
    });
}