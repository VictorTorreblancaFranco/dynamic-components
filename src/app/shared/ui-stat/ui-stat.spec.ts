import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiStat } from './ui-stat';

describe('UiStat', () => {
  let component: UiStat;
  let fixture: ComponentFixture<UiStat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiStat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UiStat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
