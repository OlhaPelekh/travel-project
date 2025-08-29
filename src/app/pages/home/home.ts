import { Component, OnInit } from '@angular/core';
import { Filter } from './filter/filter';
import { Gallery } from './gallery/gallery';
import { ITour } from '../../types/tour';
import { TourService } from '../../services/tour.service';
import { ITourApiResponse } from '../../types/tour';

@Component({
  selector: 'app-home',
  imports: [Filter, Gallery],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  tours: ITour[] = [];

  constructor(private tourService: TourService) { }

  ngOnInit(): void {
    this.loadTours();
  }

  private processToursResponse(response: ITourApiResponse): void {
    if (response.success && response.data) {
      this.tours = response.data.map(tour => ({
        id: tour._id,
        country: tour.country,
        climate: tour.climate,
        duration: tour.duration,
        name: tour.hotel.name,
        stars: tour.hotel.stars,
        price: tour.price,
        image: tour.image,
        description: tour.description
      }));
    }
  }

  private loadTours(): void {
    this.tourService.getTours().subscribe({
      next: (response: ITourApiResponse) => {
        this.processToursResponse(response);
        console.log(response.data);
      },
      error: (error: ITourApiResponse) => {
        console.error('Error loading tours:', error);
      }
    });
  }

  onFilterChanged(filterData: { search: string; climate: string; duration: string; stars: string }): void {
    this.tourService.filterTours(filterData.search, filterData.climate, filterData.duration, filterData.stars).subscribe({
      next: (response: ITourApiResponse) => {
        this.processToursResponse(response);
        console.log('Filtered tours:', response.data);
      },
      error: (error: ITourApiResponse) => {
        console.error('Error filtering tours:', error);
      }
    });
  }
}
