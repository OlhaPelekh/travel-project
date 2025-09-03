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

  constructor(private router: Router) { }

  onBookTour(tour: ITour): void {
    console.log('Booking tour:', tour.name);
    this.router.navigate(['/tour', tour.id]);
  }
}
