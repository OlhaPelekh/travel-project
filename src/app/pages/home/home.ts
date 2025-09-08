import { Component, OnInit } from '@angular/core';
import { Filter } from './filter/filter';
import { Gallery } from './gallery/gallery';
import { ITour, IPaginationInfo } from '../../types/tour';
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
  pagination: IPaginationInfo | null = null;
  currentPage: number = 1;
  currentFilters: { search: string; climate: string; duration: string; stars: string } = {
    search: '',
    climate: '',
    duration: '',
    stars: ''
  };

  constructor(private tourService: TourService) { }

  ngOnInit(): void {
    this.loadTours();
  }

  private processToursResponse(response: ITourApiResponse): void {
    if (response.success && response.data) {
      this.tours = response.data;
      this.pagination = response.pagination;
    }
  }

  private loadTours(): void {
    this.tourService.getTours(this.currentPage).subscribe({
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
    this.currentFilters = filterData;
    this.currentPage = 1; // Reset to first page when filtering
    this.tourService.filterTours(filterData.search, filterData.climate, filterData.duration, filterData.stars, this.currentPage).subscribe({
      next: (response: ITourApiResponse) => {
        this.processToursResponse(response);
        console.log('Filtered tours:', response.data);
      },
      error: (error: ITourApiResponse) => {
        console.error('Error filtering tours:', error);
      }
    });
  }

  onPageChanged(page: number): void {
    this.currentPage = page;
    if (this.isFiltered()) {
      this.tourService.filterTours(
        this.currentFilters.search, 
        this.currentFilters.climate, 
        this.currentFilters.duration, 
        this.currentFilters.stars, 
        this.currentPage
      ).subscribe({
        next: (response: ITourApiResponse) => {
          this.processToursResponse(response);
        },
        error: (error: ITourApiResponse) => {
          console.error('Error loading filtered tours:', error);
        }
      });
    } else {
      this.loadTours();
    }
  }

  private isFiltered(): boolean {
    return !!(this.currentFilters.search || this.currentFilters.climate || this.currentFilters.duration || this.currentFilters.stars);
  }
}