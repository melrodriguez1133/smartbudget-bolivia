import { TestBed } from '@angular/core/testing';

import { Installment } from './installment';

describe('Installment', () => {
  let service: Installment;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Installment);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
