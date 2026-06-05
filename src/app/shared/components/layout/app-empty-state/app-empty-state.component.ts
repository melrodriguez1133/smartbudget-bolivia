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
  addOutline,
  folderOpenOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonIcon,
  ],
  templateUrl:
    './app-empty-state.component.html',
  styleUrls: [
    './app-empty-state.component.scss',
  ],
})
export class AppEmptyStateComponent {
  readonly title =
    input('No hay información');

  readonly message =
    input(
      'Todavía no existen registros para mostrar.'
    );

  readonly buttonText =
    input('Agregar');

  readonly icon =
    input('folder-open-outline');

  readonly showAction =
    input(true);

  readonly action =
    output<void>();

  constructor() {
    addIcons({
      addOutline,
      folderOpenOutline,
    });
  }

  onAction(): void {
    this.action.emit();
  }
}