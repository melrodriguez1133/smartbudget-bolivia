import {
  Component,
  input,
  output,
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonIcon,
    FormsModule,
  ],
  templateUrl:
    './profile-settings.component.html',
  styleUrls: [
    './profile-settings.component.scss',
  ],
})
export class ProfileSettingsComponent {
  readonly name =
    input('');

  readonly email =
    input('');

  readonly save =
    output<{
      name: string;
      email: string;
    }>();

  profileName =
    '';

  profileEmail =
    '';

  ngOnInit(): void {
    this.profileName =
      this.name();

    this.profileEmail =
      this.email();
  }

  onSave(): void {
    this.save.emit({
      name:
        this.profileName,
      email:
        this.profileEmail,
    });
  }
}