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

import { addIcons } from 'ionicons';
import {
  alertCircleOutline,
  refreshOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonIcon,
  ],
  templateUrl:
    './error-state.component.html',
  styleUrls: [
    './error-state.component.scss',
  ],
})
export class ErrorStateComponent {
  readonly title =
    input('Algo salió mal');

  readonly message =
    input(
      'Ocurrió un problema al cargar la información.'
    );

  readonly buttonText =
    input('Reintentar');

  readonly showAction =
    input(true);

  readonly retry =
    output<void>();

  constructor() {
    addIcons({
      alertCircleOutline,
      refreshOutline,
    });
  }

  onRetry(): void {
    this.retry.emit();
  }
}