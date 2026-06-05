import {
  Component,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonTitle,
  IonIcon,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  notificationsOutline,
  settingsOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonTitle,
    IonIcon,
  ],
  templateUrl:
    './app-header.component.html',
  styleUrls: [
    './app-header.component.scss',
  ],
})
export class AppHeaderComponent {
  readonly title =
    input.required<string>();

  readonly showBackButton =
    input(false);

  readonly showNotifications =
    input(false);

  readonly showSettings =
    input(false);

  readonly back =
    output<void>();

  readonly notifications =
    output<void>();

  readonly settings =
    output<void>();

  constructor() {
    addIcons({
      arrowBackOutline,
      notificationsOutline,
      settingsOutline,
    });
  }

  onBack(): void {
    this.back.emit();
  }

  onNotifications(): void {
    this.notifications.emit();
  }

  onSettings(): void {
    this.settings.emit();
  }
}