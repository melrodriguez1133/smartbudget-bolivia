import {
  Component,
  computed,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonIcon,
  IonBadge,
} from '@ionic/angular/standalone';

export type CommitmentType =
  | 'fixed-expense'
  | 'installment'
  | 'debt';

export interface CommitmentItem {
  id: string;
  title: string;
  description?: string;
  amount: number;
  dueDate: string;
  type: CommitmentType;
}

@Component({
  selector: 'app-commitment-item',
  standalone: true,
  imports: [
    CommonModule,
    IonIcon,
    IonBadge,
  ],
  templateUrl:
    './commitment-item.component.html',
  styleUrls: [
    './commitment-item.component.scss',
  ],
})
export class CommitmentItemComponent {
  readonly commitment =
    input.required<CommitmentItem>();

  readonly currency =
    input('BOB');

  readonly selected =
    output<CommitmentItem>();

  readonly icon =
    computed(() => {
      switch (
        this.commitment().type
      ) {
        case 'fixed-expense':
          return 'wallet-outline';

        case 'installment':
          return 'card-outline';

        case 'debt':
          return 'alert-circle-outline';

        default:
          return 'wallet-outline';
      }
    });

  readonly badgeText =
    computed(() => {
      switch (
        this.commitment().type
      ) {
        case 'fixed-expense':
          return 'Gasto Fijo';

        case 'installment':
          return 'Cuota';

        case 'debt':
          return 'Deuda';

        default:
          return '';
      }
    });

  readonly badgeClass =
    computed(() => {
      switch (
        this.commitment().type
      ) {
        case 'fixed-expense':
          return 'primary';

        case 'installment':
          return 'warning';

        case 'debt':
          return 'danger';

        default:
          return 'primary';
      }
    });

  onSelect(): void {
    this.selected.emit(
      this.commitment()
    );
  }
}