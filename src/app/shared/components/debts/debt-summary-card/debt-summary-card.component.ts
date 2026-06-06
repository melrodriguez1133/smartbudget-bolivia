import {
  Component,
  computed,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonIcon,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  cardOutline,
  alertCircleOutline,
  checkmarkCircleOutline, trendingDownOutline } from 'ionicons/icons';

@Component({
  selector: 'app-debt-summary-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
  templateUrl:
    './debt-summary-card.component.html',
  styleUrls: [
    './debt-summary-card.component.scss',
  ],
})
export class DebtSummaryCardComponent {
  readonly totalDebt =
    input.required<number>();

  readonly pendingDebt =
    input.required<number>();

  readonly currency =
    input('BOB');

  readonly paidDebt =
    computed(() =>
      this.totalDebt() -
      this.pendingDebt()
    );

  readonly progress =
    computed(() => {
      if (this.totalDebt() === 0) {
        return 0;
      }

      return (
        this.paidDebt() /
        this.totalDebt()
      );
    });

  readonly progressPercentage =
    computed(() =>
      Math.round(
        this.progress() * 100
      )
    );

  constructor() {
    addIcons({alertCircleOutline,trendingDownOutline,cardOutline,checkmarkCircleOutline,});
  }
}