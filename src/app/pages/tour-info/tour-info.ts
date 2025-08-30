import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TourService } from '../../services/tour.service';
import { ITour } from '../../types/tour';
import { ITourDetailApiResponse } from '../../types/tour';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-tour-info',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './tour-info.html',
  styleUrl: './tour-info.css'
})
export class TourInfo implements OnInit {
  tour: ITour = {} as ITour;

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
          this.tour = {
            id: response.data._id,
            country: response.data.country,
            climate: response.data.climate,
            duration: response.data.duration,
            name: response.data.hotel.name,
            stars: response.data.hotel.stars,
            price: response.data.price,
            image: response.data.image,
            description: response.data.description
          };
        }
        console.log('Loaded tour by ID:', response.data);
      },
      error: (error: ITourDetailApiResponse) => {
        console.error('Error loading tour by ID:', error);
      }
    });
  }

}
