import {
  Component,
  computed,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { SavingsGoal } from '../../../../../models/savings-goal.interface';

@Component({
  selector: 'app-goal-progress',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl:
    './goal-progress.component.html',
  styleUrls: [
    './goal-progress.component.scss',
  ],
})
export class GoalProgressComponent {
  readonly goal =
    input.required<SavingsGoal>();

  readonly currency =
    input('BOB');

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
          (goal.currentAmount * 100) /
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

  readonly completed =
    computed(() =>
      this.progress() >= 100
    );
}