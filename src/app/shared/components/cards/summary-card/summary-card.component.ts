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

@Component({
  selector: 'app-summary-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
  templateUrl:
    './summary-card.component.html',
  styleUrls: [
    './summary-card.component.scss',
  ],
})
export class SummaryCardComponent {
  readonly title =
    input.required<string>();

  readonly subtitle =
    input<string>('');

  readonly amount =
    input.required<number>();

  readonly currency =
    input('BOB');

  readonly icon =
    input('analytics-outline');

  readonly variant = input<
    'primary' |
    'success' |
    'warning' |
    'danger'
  >('primary');

  readonly formattedAmount =
    computed(() =>
      `${this.currency()} ${this.amount().toLocaleString()}`
    );
}