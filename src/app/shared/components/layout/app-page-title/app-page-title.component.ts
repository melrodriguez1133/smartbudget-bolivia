import {
  Component,
  input,
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-title',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl:
    './app-page-title.component.html',
  styleUrls: [
    './app-page-title.component.scss',
  ],
})
export class AppPageTitleComponent {
  readonly title =
    input.required<string>();

  readonly subtitle =
    input<string>('');

  readonly centered =
    input(false);
}