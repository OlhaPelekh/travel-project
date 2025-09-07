import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TourService } from '../../services/tour.service';
import { ITour } from '../../types/tour';
import { ITourDetailApiResponse } from '../../types/tour';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { BookingModal } from '../../shared/booking-modal/booking-modal';

@Component({
  selector: 'app-tour-info',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    BookingModal
  ],
  templateUrl: './tour-info.html',
  styleUrl: './tour-info.css'
})
export class TourInfo implements OnInit {
  tour: ITour | null = null;
  showModalFlag = false;

  constructor(
    private tourService: TourService,
    private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    const id: string | null = this.activatedRoute.snapshot.paramMap.get('id');

    this.loadTour(id);
  }

  private loadTour(id: string | null): void {
    console.log('Loading tour with ID:', id);
    this.tourService.getTourById(id).subscribe({
      next: (response: ITourDetailApiResponse) => {
        if (response.success && response.data) {
          this.tour = response.data;
        }
        console.log('Loaded tour by ID:', response.data);
      },
      error: (error: ITourDetailApiResponse) => {
        console.error('Error loading tour by ID:', error);
      }
    });
  }

  showModal(): void {
    this.showModalFlag = true;
  }

  closeModal(): void {
    this.showModalFlag = false;
  }

}
