import {
  Component,
  computed,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonIcon,
  IonButton,
} from '@ionic/angular/standalone';

import { SavingsGoal } from '../../../../../models/savings-goal.interface';

@Component({
  selector: 'app-savings-goal-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
    IonButton,
  ],
  templateUrl:
    './savings-goal-card.component.html',
  styleUrls: [
    './savings-goal-card.component.scss',
  ],
})
export class SavingsGoalCardComponent {
  readonly goal =
    input.required<SavingsGoal>();

  readonly currency =
    input('BOB');

  readonly contribute =
    output<SavingsGoal>();

  readonly details =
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

  readonly remaining =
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

  onContribute(): void {
    this.contribute.emit(
      this.goal()
    );
  }

  onDetails(): void {
    this.details.emit(
      this.goal()
    );
  }
}