import {
  Component,
  OnInit,
  inject,
  input,
  output,
} from '@angular/core';

import {
  CommonModule,
} from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
} from '@ionic/angular/standalone';

import { SavingsContribution } from '../../../../../models/savings-contribution.interface';

@Component({
  selector: 'app-savings-contribution-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
  ],
  templateUrl:
    './savings-contribution-form.component.html',
  styleUrls: [
    './savings-contribution-form.component.scss',
  ],
})
export class SavingsContributionFormComponent
  implements OnInit
{
  readonly saved =
    output<SavingsContribution>();

  private readonly fb =
    inject(FormBuilder);

  form!: FormGroup;

  readonly goalId = input.required<string>();

  ngOnInit(): void {
    this.form =
      this.fb.group({
        amount: [
          null,
          [
            Validators.required,
            Validators.min(1),
          ],
        ],
        date: [
          new Date()
            .toISOString()
            .split('T')[0],
          Validators.required,
        ],
        note: [''],
      });
  }

  submit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const contribution: SavingsContribution = {
  id: crypto.randomUUID(),
  goalId: this.goalId(),
  amount: this.form.value.amount ?? 0,
  contributionDate: this.form.value.date ?? '',
  note: this.form.value.note ?? '',
};
  this.saved.emit(contribution);

  this.form.reset({
    amount: null,
    date: new Date()
      .toISOString()
      .split('T')[0],
    note: '',
  });
}
}