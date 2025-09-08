import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking-access-modal',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './booking-access-modal.html',
  styleUrl: './booking-access-modal.css'
})
export class BookingAccessModal {
  constructor(private router: Router) { }
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

  onClose():void {
    this.close.emit();
  }

  register(): void {
    this.router.navigate(['signup'])
  }
}
