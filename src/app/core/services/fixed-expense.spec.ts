import { TestBed } from '@angular/core/testing';

import { FixedExpense } from './fixed-expense';

describe('FixedExpense', () => {
  let service: FixedExpense;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FixedExpense);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
