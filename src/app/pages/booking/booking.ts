import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import { TourService } from '../../services/tour.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ITicketFromApi } from '../../types/ticket';
import { ITourFromApi } from '../../types/tour';
import { PriceCalculator } from '../../utils/priceCalculator';

@Component({
  selector: 'app-booking',
  imports: [CommonModule, MatTableModule, MatButtonModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking implements OnInit {
  tickets: ITicketFromApi[] = [];
  tours: Record<string, ITourFromApi> = {};
  displayedColumns: string[] = ['country', 'dateDeparture', 'duration', 'quantity', 'discount', 'total', 'actions'];

  constructor(
    private bookingService: BookingService,
    private authService: AuthService,
    private tourService: TourService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      const userId = user?._id || null;
      this.loadTickets(userId);
    });
  }

  loadTickets(userId: string | null): void {
    this.bookingService.getTicketsByUserId(userId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.tickets = response.data;
          this.loadToursForTickets();
        }
      },
      error: (err) => {
        console.error('Error loading tickets:', err);
      }
    });
  }

  loadToursForTickets(): void {
    const uniqueTourIds = [...new Set(this.tickets.map(ticket => ticket.tourId))];

    uniqueTourIds.forEach(tourId => {
      this.tourService.getTourById(tourId).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.tours[tourId] = response.data;
          }
        },
        error: (err) => {
          console.error(`Error loading tour ${tourId}:`, err);
        }
      });
    });
  }

  getTourForTicket(ticket: ITicketFromApi): ITourFromApi | null {
    return this.tours[ticket.tourId];
  }

  getTotalPrice(ticket: ITicketFromApi): number {
    const tour = this.getTourForTicket(ticket);
    if (!tour) return 0;
    return PriceCalculator.getTotalPrice(Number(ticket.quantity), tour.price);
  }

  deleteTicket(id: string): void {
    this.bookingService.deleteTicketById(id).subscribe({
      next: (response) => {
        if (response.success) {
          this.tickets = this.tickets.filter(ticket => ticket._id !== id);
        }
      },
      error: (err) => {
        console.error('Error deleting ticket:', err);
      }
    });
  }
}
