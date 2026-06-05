import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AppPageTitleComponent } from './app-page-title.component';

describe('AppPageTitleComponent', () => {
  let component: AppPageTitleComponent;
  let fixture: ComponentFixture<AppPageTitleComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [AppPageTitleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppPageTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
