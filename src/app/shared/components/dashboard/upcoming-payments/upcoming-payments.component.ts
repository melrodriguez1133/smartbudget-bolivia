import {
  Component,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonIcon,
  IonBadge,
} from '@ionic/angular/standalone';

export interface UpcomingPayment {
  id: string;
  description: string;
  amount: number;
  dueDate: string;
  type:
    | 'fixed-expense'
    | 'installment'
    | 'debt';
}

@Component({
  selector: 'app-upcoming-payments',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonIcon,
    IonBadge,
  ],
  templateUrl:
    './upcoming-payments.component.html',
  styleUrls: [
    './upcoming-payments.component.scss',
  ],
})
export class UpcomingPaymentsComponent {
  readonly payments =
    input<UpcomingPayment[]>([]);

  readonly currency =
    input('BOB');

  readonly paymentSelected =
    output<UpcomingPayment>();

  selectPayment(
    payment: UpcomingPayment
  ): void {
    this.paymentSelected.emit(
      payment
    );
  }

  getTypeLabel(
    type: UpcomingPayment['type']
  ): string {
    switch (type) {
      case 'fixed-expense':
        return 'Gasto Fijo';

      case 'installment':
        return 'Cuota';

      case 'debt':
        return 'Deuda';

      default:
        return '';
    }
  }

  getTypeClass(
    type: UpcomingPayment['type']
  ): string {
    switch (type) {
      case 'fixed-expense':
        return 'primary';

      case 'installment':
        return 'warning';

      case 'debt':
        return 'danger';

      default:
        return 'primary';
    }
  }

  getIcon(
    type: UpcomingPayment['type']
  ): string {
    switch (type) {
      case 'fixed-expense':
        return 'wallet-outline';

      case 'installment':
        return 'card-outline';

      case 'debt':
        return 'alert-circle-outline';

      default:
        return 'wallet-outline';
    }
  }
}