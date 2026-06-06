import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { IonIcon } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  swapHorizontalOutline,
  cardOutline,
  walletOutline,
  settingsOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-bottom-navigation',
  standalone: true,
  templateUrl: './bottom-navigation.component.html',
  styleUrls: ['./bottom-navigation.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonIcon
  ]
})
export class BottomNavigationComponent {

  constructor() {

    addIcons({
      homeOutline,
      swapHorizontalOutline,
      cardOutline,
      walletOutline,
      settingsOutline
    });

  }

}