import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FixedExpenseCardComponent } from './fixed-expense-card.component';

describe('FixedExpenseCardComponent', () => {
  let component: FixedExpenseCardComponent;
  let fixture: ComponentFixture<FixedExpenseCardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [FixedExpenseCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FixedExpenseCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
