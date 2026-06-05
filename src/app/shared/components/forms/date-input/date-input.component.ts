import {
  Component,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';

import {
  IonItem,
  IonLabel,
  IonDatetime,
  IonModal,
  IonButton,
  IonText,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-date-input',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonItem,
    IonLabel,
    IonDatetime,
    IonModal,
    IonButton,
    IonText,
  ],
  templateUrl:
    './date-input.component.html',
  styleUrls: [
    './date-input.component.scss',
  ],
})
export class DateInputComponent {
  readonly label =
    input('Fecha');

  readonly placeholder =
    input('Seleccionar fecha');

  readonly control =
    input.required<FormControl>();

  readonly dateChanged =
    output<string>();

  isOpen = false;

  openModal(): void {
    this.isOpen = true;
  }

  closeModal(): void {
    this.isOpen = false;
  }

  onDateChange(
    event: CustomEvent
  ): void {
    const value =
      event.detail.value as string;

    this.control().setValue(
      value
    );

    this.dateChanged.emit(
      value
    );

    this.closeModal();
  }

  formatDate(): string {
    const value =
      this.control().value;

    if (!value) {
      return this.placeholder();
    }

    return new Date(
      value
    ).toLocaleDateString(
      'es-BO'
    );
  }
}