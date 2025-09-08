import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourInfo } from './tour-info';

describe('tourInfo', () => {
  let component: TourInfo;
  let fixture: ComponentFixture<TourInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TourInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
