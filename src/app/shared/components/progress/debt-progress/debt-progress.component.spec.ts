import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DebtProgressComponent } from './debt-progress.component';

describe('DebtProgressComponent', () => {
  let component: DebtProgressComponent;
  let fixture: ComponentFixture<DebtProgressComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [DebtProgressComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DebtProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
