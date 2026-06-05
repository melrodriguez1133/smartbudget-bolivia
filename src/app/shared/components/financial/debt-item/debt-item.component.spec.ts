import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DebtItemComponent } from './debt-item.component';

describe('DebtItemComponent', () => {
  let component: DebtItemComponent;
  let fixture: ComponentFixture<DebtItemComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [DebtItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DebtItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
