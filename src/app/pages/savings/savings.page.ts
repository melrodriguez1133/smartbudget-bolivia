import {
  Component,
  computed,
  signal,
} from '@angular/core';

import {
  IonIcon,  
  IonContent, IonHeader, IonToolbar } from '@ionic/angular/standalone';

import { AppHeaderComponent } from '../../shared/components/layout/app-header/app-header.component';
import { AppPageTitleComponent } from '../../shared/components/layout/app-page-title/app-page-title.component';
import { AppEmptyStateComponent } from '../../shared/components/layout/app-empty-state/app-empty-state.component';
import { SavingsGoalCardComponent } from '../../shared/components/savings/savings-goal-card/savings-goal-card.component';
import { SavingsContributionFormComponent } from '../../shared/components/savings/savings-contribution-form/savings-contribution-form.component';

import { GoalProgressComponent } from '../../shared/components/progress/goal-progress/goal-progress.component';

import { GoalItemComponent } from '../../shared/components/financial/goal-item/goal-item.component';


import { SavingsGoal } from '../../../models/savings-goal.interface';
import { SavingsContribution } from '../../../models/savings-contribution.interface';
import { RouterLink } from '@angular/router';
import { BottomNavigationComponent } from '../../shared/components/bottom-navigation/bottom-navigation.component';
@Component({
  selector: 'app-savings',
  standalone: true,
  imports: [IonToolbar, IonHeader, IonContent,IonIcon, RouterLink,
    IonContent,
    RouterLink,
    AppHeaderComponent,
    AppPageTitleComponent,
    AppEmptyStateComponent,
    SavingsGoalCardComponent,
    GoalProgressComponent,
    GoalItemComponent,
    SavingsContributionFormComponent,
    BottomNavigationComponent,
  ],
  templateUrl:
    './savings.page.html',
  styleUrls: [
    './savings.page.scss',
  ],
})
export class SavingsPage {
  readonly goals =
    signal<SavingsGoal[]>([
      {
        id: '1',
        name: 'Fondo de Emergencia',
        description:
          'Ahorro para imprevistos',
        targetAmount: 10000,
        currentAmount: 4200,
        currency: 'BOB',
        targetDate:
          '2026-12-31',
        createdAt:
          new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Vacaciones',
        description:
          'Viaje familiar',
        targetAmount: 8000,
        currentAmount: 2800,
        currency: 'BOB',
        targetDate:
          '2026-11-30',
        createdAt:
          new Date().toISOString(),
      },
    ]);

  readonly selectedGoal =
    signal<SavingsGoal | null>(
      null
    );

  readonly totalSaved =
    computed(() =>
      this.goals().reduce(
        (total, goal) =>
          total +
          goal.currentAmount,
        0
      )
    );

  readonly totalTarget =
    computed(() =>
      this.goals().reduce(
        (total, goal) =>
          total +
          goal.targetAmount,
        0
      )
    );

  constructor() {
    this.selectedGoal.set(
      this.goals()[0]
    );
  }

  openGoal(
    goal: SavingsGoal
  ): void {
    this.selectedGoal.set(
      goal
    );
  }

  addContribution(
    contribution: SavingsContribution
  ): void {
    console.log(
      contribution
    );
  }

  viewGoalDetails(
    goal: SavingsGoal
  ): void {
    this.selectedGoal.set(
      goal
    );
  }

  createGoal(): void {
    console.log(
      'create goal'
    );
  }
}