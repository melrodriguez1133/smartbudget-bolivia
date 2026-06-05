import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DebtPaymentFormComponent } from './debt-payment-form.component';

describe('DebtPaymentFormComponent', () => {
  let component: DebtPaymentFormComponent;
  let fixture: ComponentFixture<DebtPaymentFormComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [DebtPaymentFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DebtPaymentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
