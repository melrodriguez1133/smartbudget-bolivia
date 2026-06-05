import {
  Component,
  input,
  computed,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonIcon,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  walletOutline,
  trendingUpOutline,
  trendingDownOutline,
  cardOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-financial-summary',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
  templateUrl:
    './financial-summary.component.html',
  styleUrls: [
    './financial-summary.component.scss',
  ],
})
export class FinancialSummaryComponent {
  readonly totalIncome =
    input.required<number>();

  readonly totalExpenses =
    input.required<number>();

  readonly totalSavings =
    input.required<number>();

  readonly totalDebt =
    input.required<number>();

  readonly currency =
    input('BOB');

  readonly availableBalance =
    computed(() => {
      return (
        this.totalIncome() -
        this.totalExpenses()
      );
    });

  constructor() {
    addIcons({
      walletOutline,
      trendingUpOutline,
      trendingDownOutline,
      cardOutline,
    });
  }
}