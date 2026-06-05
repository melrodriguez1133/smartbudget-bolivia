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

import { SavingsGoal } from '../../../../../models/savings-goal.interface';

@Component({
  selector: 'app-goal-item',
  standalone: true,
  imports: [
    CommonModule,
    IonIcon,
    IonBadge,
  ],
  templateUrl:
    './goal-item.component.html',
  styleUrls: [
    './goal-item.component.scss',
  ],
})
export class GoalItemComponent {
  readonly goal =
    input.required<SavingsGoal>();

  readonly currency =
    input('BOB');

  readonly selected =
    output<SavingsGoal>();

  readonly progress =
    computed(() => {
      const goal =
        this.goal();

      if (
        goal.targetAmount === 0
      ) {
        return 0;
      }

      return Math.min(
        Math.round(
          (goal.currentAmount *
            100) /
            goal.targetAmount
        ),
        100
      );
    });

  readonly remainingAmount =
    computed(() => {
      const goal =
        this.goal();

      return Math.max(
        goal.targetAmount -
          goal.currentAmount,
        0
      );
    });

  readonly status =
    computed(() => {
      const progress =
        this.progress();

      if (progress >= 100) {
        return 'completed';
      }

      if (progress >= 60) {
        return 'active';
      }

      return 'started';
    });

  onSelect(): void {
    this.selected.emit(
      this.goal()
    );
  }
}