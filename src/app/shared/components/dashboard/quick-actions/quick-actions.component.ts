import {
  Component,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonIcon,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  addOutline,
  walletOutline,
  cardOutline,
  trophyOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [
    CommonModule,
    IonIcon,
  ],
  templateUrl:
    './quick-actions.component.html',
  styleUrls: [
    './quick-actions.component.scss',
  ],
})
export class QuickActionsComponent {
  readonly addIncome =
    output<void>();

  readonly addExpense =
    output<void>();

  readonly addDebt =
    output<void>();

  readonly addSaving =
    output<void>();

  constructor() {
    addIcons({
      addOutline,
      walletOutline,
      cardOutline,
      trophyOutline,
    });
  }

  onAddIncome(): void {
    this.addIncome.emit();
  }

  onAddExpense(): void {
    this.addExpense.emit();
  }

  onAddDebt(): void {
    this.addDebt.emit();
  }

  onAddSaving(): void {
    this.addSaving.emit();
  }
}