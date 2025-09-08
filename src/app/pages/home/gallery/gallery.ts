import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatPaginatorModule } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ITour, IPaginationInfo } from '../../../types/tour';
import { AuthService } from '../../../services/auth.service';
import { BookingAccessModal } from '../../../shared/booking-access-modal/booking-access-modal';

@Component({
  selector: 'app-gallery',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatPaginatorModule,
    BookingAccessModal
  ],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})

export class Gallery {
  constructor(private router: Router, private authService: AuthService) { }

  @Input() tours: ITour[] = [];
  @Input() pagination: IPaginationInfo | null = null;
  @Output() pageChanged = new EventEmitter<number>();
  showModalFlag = false;

  onBookTour(tour: ITour): void {
    console.log('Booking tour:', tour.hotel.name);
    this.router.navigate(['/tour', tour._id]);
  }

  public isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  showModal(): void {
    this.showModalFlag = true;
  }

  closeModal(): void {
    this.showModalFlag = false;
  }

  onPageChange(event: any): void {
    this.pageChanged.emit(event.pageIndex + 1);
  }
}
