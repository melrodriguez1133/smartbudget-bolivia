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
  selector: 'app-metric-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
  templateUrl:
    './metric-card.component.html',
  styleUrls: [
    './metric-card.component.scss',
  ],
})
export class MetricCardComponent {
  readonly title =
    input.required<string>();

  readonly value =
    input.required<number>();

  readonly currency =
    input('BOB');

  readonly icon =
    input('wallet-outline');

  readonly variant = input<
    'primary' |
    'success' |
    'warning' |
    'danger'
  >('primary');

  readonly percentage =
    input<number | null>(null);

  readonly formattedValue =
    computed(() =>
      `${this.currency()} ${this.value().toLocaleString()}`
    );
}