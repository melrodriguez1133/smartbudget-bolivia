import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommitmentsPage } from './commitments.page';

describe('CommitmentsPage', () => {
  let component: CommitmentsPage;
  let fixture: ComponentFixture<CommitmentsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CommitmentsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
