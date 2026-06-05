import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DebtSummaryCardComponent } from './debt-summary-card.component';

describe('DebtSummaryCardComponent', () => {
  let component: DebtSummaryCardComponent;
  let fixture: ComponentFixture<DebtSummaryCardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [DebtSummaryCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DebtSummaryCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
