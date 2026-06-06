import {
  Component,
  signal,
} from '@angular/core';

import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonIcon } from '@ionic/angular/standalone';

import { AppHeaderComponent } from '../../shared/components/layout/app-header/app-header.component';
import { AppPageTitleComponent } from '../../shared/components/layout/app-page-title/app-page-title.component';

import { ProfileSettingsComponent } from '../../shared/components/settings/profile-settings/profile-settings.component';
import { CurrencySettingsComponent } from '../../shared/components/settings/currency-settings/currency-settings.component';

import { Currency } from '../../../models/currency.type';
import { RouterLink } from '@angular/router';
import { BottomNavigationComponent } from '../../shared/components/bottom-navigation/bottom-navigation.component';
@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [IonIcon, IonTitle, IonToolbar, IonHeader, 
    IonContent,
    RouterLink,
    AppHeaderComponent,
    AppPageTitleComponent,
    ProfileSettingsComponent,
    CurrencySettingsComponent,
    BottomNavigationComponent,
  ],
  templateUrl:
    './settings.page.html',
  styleUrls: [
    './settings.page.scss',
  ],
})
export class SettingsPage {
  readonly userName =
    signal(
      'Usuario SmartBudget'
    );

  readonly userEmail =
    signal(
      'usuario@email.com'
    );

  readonly currency =
    signal<Currency>(
      'BOB'
    );

  updateProfile(
    profile: {
      name: string;
      email: string;
    }
  ): void {
    this.userName.set(
      profile.name
    );

    this.userEmail.set(
      profile.email
    );
  }

  updateCurrency(
    currency: Currency
  ): void {
    this.currency.set(
      currency
    );
  }
}