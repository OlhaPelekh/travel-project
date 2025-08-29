import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ITour } from '../../../types/tour';

@Component({
  selector: 'app-gallery',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})

export class Gallery {
  @Input() tours: ITour[] = [];
}

//   private loadDefaulttours(): void {
//     this.tours = [
//       {
//         id: 1,
//         title: 'The Oasis',
//         climate: 'Dry',
//         location: 'Rio de Janeiro, Brazil',
//         price: 7000,
//         stars: '4.8',
//         image: '/assets/img/gallery.png'
//       },
//       {
//         id: 2,
//         title: 'Mountain Paradise',
//         climate: 'Temperate',
//         location: 'Swiss Alps, Switzerland',
//         price: 5500,
//         stars: '4.9',
//         image: '/assets/img/gallery.png'
//       },
//       {
//         id: 3,
//         title: 'Tropical Escape',
//         climate: 'Tropical',
//         location: 'Bali, Indonesia',
//         price: 3200,
//         stars: '4.7',
//         image: '/assets/img/gallery.png'
//       },
//       {
//         id: 4,
//         title: 'Desert Adventure',
//         climate: 'Desert',
//         location: 'Sahara, Morocco',
//         price: 4800,
//         stars: '4.6',
//         image: '/assets/img/gallery.png'
//       },
//       {
//         id: 5,
//         title: 'Arctic Wonder',
//         climate: 'Polar',
//         location: 'Iceland',
//         price: 6200,
//         stars: '4.8',
//         image: '/assets/img/gallery.png'
//       },
//       {
//         id: 6,
//         title: 'Coastal Bliss',
//         climate: 'Temperate',
//         location: 'Santorini, Greece',
//         price: 4500,
//         stars: '4.9',
//         image: '/assets/img/gallery.png'
//       },
//       {
//         id: 7,
//         title: 'Rainforest Journey',
//         climate: 'Tropical',
//         location: 'Amazon, Brazil',
//         price: 3800,
//         stars: '4.5',
//         image: '/assets/img/gallery.png'
//       },
//       {
//         id: 8,
//         title: 'Urban Explorer',
//         climate: 'Continental',
//         location: 'Tokyo, Japan',
//         price: 5200,
//         stars: '4.7',
//         image: '/assets/img/gallery.png'
//       }
//     ];
//     this.isLoading = false;
//   }

  // onBookTour(tour: ITour): void {
  //   console.log('Booking tour:', tour.title);
  //    this.router.navigate([tour.id]);
  // }
// }
