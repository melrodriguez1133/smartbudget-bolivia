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
  walletOutline,
  trendingUpOutline,
  trendingDownOutline,
  cardOutline,
  person,
  checkmarkCircle,
  alertCircle, analyticsOutline, statsChartOutline } from 'ionicons/icons';
@Component({
  selector: 'app-balance-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
  templateUrl:
    './balance-card.component.html',
  styleUrls: [
    './balance-card.component.scss',
  ],
})
export class BalanceCardComponent {
  readonly title =
    input('Balance Disponible');

  readonly amount =
    input.required<number>();

  readonly currency =
    input('BOB');

  readonly income =
    input(0);

  readonly expenses =
    input(0);

  readonly trend = computed(() =>
    this.income() >= this.expenses()
  );

  constructor() {
    addIcons({analyticsOutline,statsChartOutline,walletOutline,trendingUpOutline,trendingDownOutline,cardOutline,person,checkmarkCircle,alertCircle,});
  }
}