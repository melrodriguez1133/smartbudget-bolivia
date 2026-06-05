import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SavingsGoalCardComponent } from './savings-goal-card.component';

describe('SavingsGoalCardComponent', () => {
  let component: SavingsGoalCardComponent;
  let fixture: ComponentFixture<SavingsGoalCardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [SavingsGoalCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SavingsGoalCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
