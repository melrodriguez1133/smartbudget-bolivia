import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CommitmentItemComponent } from './commitment-item.component';

describe('CommitmentItemComponent', () => {
  let component: CommitmentItemComponent;
  let fixture: ComponentFixture<CommitmentItemComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CommitmentItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CommitmentItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
