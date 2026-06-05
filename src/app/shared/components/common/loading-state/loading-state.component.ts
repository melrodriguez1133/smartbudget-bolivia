import {
  Component,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonSpinner,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-loading-state',
  standalone: true,
  imports: [
    CommonModule,
    IonSpinner,
  ],
  templateUrl:
    './loading-state.component.html',
  styleUrls: [
    './loading-state.component.scss',
  ],
})
export class LoadingStateComponent {
  readonly title =
    input('Cargando información');

  readonly message =
    input(
      'Por favor espera un momento.'
    );

  readonly fullscreen =
    input(false);
}