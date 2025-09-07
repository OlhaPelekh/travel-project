import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingAccessModal } from './booking-access-modal';

describe('BookingAccessModal', () => {
  let component: BookingAccessModal;
  let fixture: ComponentFixture<BookingAccessModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingAccessModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingAccessModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
