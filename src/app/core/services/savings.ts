import { Injectable, computed, signal } from '@angular/core';
import { v4 as uuid } from 'uuid';

import { SavingsGoal } from '../../../models/savings-goal.interface';
import { SavingsContribution } from '../../../models/savings-contribution.interface';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class SavingsService {
  private readonly GOALS_KEY = 'savings-goals';
  private readonly CONTRIBUTIONS_KEY = 'savings-contributions';

  private readonly goalsSignal = signal<SavingsGoal[]>([]);
  private readonly contributionsSignal = signal<SavingsContribution[]>([]);

  readonly goals = this.goalsSignal.asReadonly();
  readonly contributions = this.contributionsSignal.asReadonly();

  readonly totalSavings = computed(() =>
    this.goals().reduce(
      (total, goal) => total + goal.currentAmount,
      0
    )
  );

  constructor(
    private readonly storageService: StorageService
  ) {}

  async initialize(): Promise<void> {
    const goals =
      (await this.storageService.getItem<SavingsGoal[]>(
        this.GOALS_KEY
      )) ?? [];

    const contributions =
      (await this.storageService.getItem<SavingsContribution[]>(
        this.CONTRIBUTIONS_KEY
      )) ?? [];

    this.goalsSignal.set(goals);
    this.contributionsSignal.set(contributions);
  }

  async createGoal(
    goal: Omit<
      SavingsGoal,
      'id' | 'currentAmount' | 'createdAt'
    >
  ): Promise<void> {
    const newGoal: SavingsGoal = {
      ...goal,
      id: uuid(),
      currentAmount: 0,
      createdAt: new Date().toISOString(),
    };

    this.goalsSignal.update((items) => [
      ...items,
      newGoal,
    ]);

    await this.persistGoals();
  }

  async updateGoal(
    goal: SavingsGoal
  ): Promise<void> {
    this.goalsSignal.update((items) =>
      items.map((item) =>
        item.id === goal.id ? goal : item
      )
    );

    await this.persistGoals();
  }

  async deleteGoal(id: string): Promise<void> {
    this.goalsSignal.update((items) =>
      items.filter((item) => item.id !== id)
    );

    this.contributionsSignal.update((items) =>
      items.filter(
        (contribution) =>
          contribution.goalId !== id
      )
    );

    await this.persistGoals();
    await this.persistContributions();
  }

  async addContribution(
    goalId: string,
    amount: number,
    notes?: string
  ): Promise<void> {
    const goal = this.getGoalById(goalId);

    if (!goal) {
      throw new Error('Savings goal not found');
    }

    const contribution: SavingsContribution = {
      id: uuid(),
      goalId,
      amount,
      date: new Date().toISOString(),
      notes,
    };

    this.contributionsSignal.update((items) => [
      ...items,
      contribution,
    ]);

    this.goalsSignal.update((items) =>
      items.map((item) =>
        item.id === goalId
          ? {
              ...item,
              currentAmount:
                item.currentAmount + amount,
            }
          : item
      )
    );

    await this.persistContributions();
    await this.persistGoals();
  }

  getGoalById(
    id: string
  ): SavingsGoal | undefined {
    return this.goals().find(
      (goal) => goal.id === id
    );
  }

  getContributionsByGoal(
    goalId: string
  ): SavingsContribution[] {
    return this.contributions()
      .filter(
        (contribution) =>
          contribution.goalId === goalId
      )
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      );
  }

  getProgressPercentage(
    goalId: string
  ): number {
    const goal = this.getGoalById(goalId);

    if (!goal) {
      return 0;
    }

    return Math.min(
      (goal.currentAmount * 100) /
        goal.targetAmount,
      100
    );
  }

  getRemainingAmount(
    goalId: string
  ): number {
    const goal = this.getGoalById(goalId);

    if (!goal) {
      return 0;
    }

    return Math.max(
      goal.targetAmount -
        goal.currentAmount,
      0
    );
  }

  async clear(): Promise<void> {
    this.goalsSignal.set([]);
    this.contributionsSignal.set([]);

    await this.storageService.removeItem(
      this.GOALS_KEY
    );

    await this.storageService.removeItem(
      this.CONTRIBUTIONS_KEY
    );
  }

  private async persistGoals(): Promise<void> {
    await this.storageService.setItem(
      this.GOALS_KEY,
      this.goals()
    );
  }

  private async persistContributions(): Promise<void> {
    await this.storageService.setItem(
      this.CONTRIBUTIONS_KEY,
      this.contributions()
    );
  }
}