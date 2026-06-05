import {
  Component,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonIcon,
  ],
  templateUrl:
    './confirm-dialog.component.html',
  styleUrls: [
    './confirm-dialog.component.scss',
  ],
})
export class ConfirmDialogComponent {
  readonly title =
    input('Confirmar acción');

  readonly message =
    input(
      '¿Estás seguro de continuar?'
    );

  readonly confirmText =
    input('Confirmar');

  readonly cancelText =
    input('Cancelar');

  readonly danger =
    input(false);

  readonly confirmed =
    output<void>();

  readonly cancelled =
    output<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}