import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SavingsContributionFormComponent } from './savings-contribution-form.component';

describe('SavingsContributionFormComponent', () => {
  let component: SavingsContributionFormComponent;
  let fixture: ComponentFixture<SavingsContributionFormComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [SavingsContributionFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SavingsContributionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
