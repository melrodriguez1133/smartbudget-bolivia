import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonButton,
  IonIcon, IonHeader, IonToolbar } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  walletOutline,
  trendingUpOutline,
  cardOutline,
  shieldCheckmarkOutline,
  arrowForwardOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonToolbar, IonHeader, 
    CommonModule,
    RouterLink,
    IonContent,
    IonButton,
    IonIcon,
  ],
})
export class HomePage {
  constructor() {
    addIcons({
      walletOutline,
      trendingUpOutline,
      cardOutline,
      shieldCheckmarkOutline,
      arrowForwardOutline,
    });
  }
}