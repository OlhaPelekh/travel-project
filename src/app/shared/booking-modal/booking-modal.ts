import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { BookingService } from '../../services/booking.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { PriceCalculator } from '../../utils/priceCalculator';
import { ITour } from '../../types/tour';

@Component({
  selector: 'app-booking-modal',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatSnackBarModule
  ],
  templateUrl: './booking-modal.html',
  styleUrl: './booking-modal.css'
})
export class BookingModal {
  @Input() isOpen = false;
  @Input() tour: ITour | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() bookingSuccess = new EventEmitter<void>();

  selectedDate: Date | null = null;
  guests: number = 1;
  minDate = new Date();

  constructor(
    private bookingService: BookingService,
    private snackBar: MatSnackBar,
    private authService: AuthService
  ) { }

  onClose(): void {
    this.close.emit();
  }

  bookTrip(): void {
    if (!this.selectedDate || !this.tour) {
      this.showError('Please select a date for your trip');
      return;
    }

    if (!this.guests || this.guests < 1) {
      this.showError('Please specify the number of guests');
      return;
    }

    this.authService.currentUser$.subscribe(user => {
      const userId =  user?._id || null;
      if (!userId) {
        this.showError('Please log in to book a trip');
        return;
      }

      const ticketData = {
        tourId: this.tour?._id || '',
        userId: userId,
        dateDeparture: this.selectedDate as Date,
        quantity: this.guests,
        discount: PriceCalculator.getDiscount(this.guests)
      };

      this.createTicket(ticketData);
    });
  }

  private createTicket(ticketData: any): void {
    this.bookingService.createTicket(ticketData).subscribe({
      next: (response) => {
        if (response.success) {
          this.showSuccess('Trip booked successfully!');
          this.bookingSuccess.emit();
          this.onClose();
        } else {
          this.showError('Failed to book the trip. Please try again.');
        }
      },
      error: (error) => {
        console.error('Error creating ticket:', error);
        this.showError('An error occurred while booking. Please try again.');
      }
    });
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }

  getTotalPrice(quantity: number, price: number) {
    return PriceCalculator.getTotalPrice(quantity, price);
  }
}
