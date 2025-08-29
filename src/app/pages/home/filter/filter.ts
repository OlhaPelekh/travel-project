import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CLIMATE_OPTIONS, DURATION_OPTIONS, HOTEL_CLASS_OPTIONS } from '../../../utils/tourOptions';

@Component({
  selector: 'app-filter',
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatSelectModule,
    MatSliderModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule
  ],
  templateUrl: './filter.html',
  styleUrl: './filter.css'
})
export class Filter {
  climateOptions = CLIMATE_OPTIONS;
  durationOptions = DURATION_OPTIONS;
  hotelClassOptions = HOTEL_CLASS_OPTIONS;

  filterData = {
    search: '',
    climate: '',
    duration: '',
    stars: ''
  };

  @Output() filterChanged = new EventEmitter<{ search: string; climate: string; duration: string; stars: string }>();

  applyFilter(): void {
    this.filterChanged.emit(this.filterData);
  }

  resetFilters(): void {
    this.filterData = {
      search: '',
      climate: '',
      duration: '',
      stars: ''
    };
    this.filterChanged.emit(this.filterData);
  }
}
