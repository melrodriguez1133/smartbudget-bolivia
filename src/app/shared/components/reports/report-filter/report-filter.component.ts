import {
  Component,
  input,
  output,
  signal,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardContent,
  IonChip,
  IonLabel,
  IonIcon,
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  calendarOutline,
  funnelOutline,
} from 'ionicons/icons';

export type ReportPeriod =
  | 'month'
  | 'quarter'
  | 'year'
  | 'all';

@Component({
  selector: 'app-report-filter',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonChip,
    IonLabel,
    IonIcon,
  ],
  templateUrl:
    './report-filter.component.html',
  styleUrls: [
    './report-filter.component.scss',
  ],
})
export class ReportFilterComponent {
  readonly selectedPeriod =
    input<ReportPeriod>('month');

  readonly periodChanged =
    output<ReportPeriod>();

  readonly activePeriod =
    signal<ReportPeriod>(
      'month'
    );

  constructor() {
    addIcons({
      calendarOutline,
      funnelOutline,
    });
  }

  ngOnInit(): void {
    this.activePeriod.set(
      this.selectedPeriod()
    );
  }

  selectPeriod(
    period: ReportPeriod
  ): void {
    this.activePeriod.set(
      period
    );

    this.periodChanged.emit(
      period
    );
  }
}