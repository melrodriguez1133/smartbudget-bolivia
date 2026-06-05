import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CurrencySettingsComponent } from './currency-settings.component';

describe('CurrencySettingsComponent', () => {
  let component: CurrencySettingsComponent;
  let fixture: ComponentFixture<CurrencySettingsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CurrencySettingsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CurrencySettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
