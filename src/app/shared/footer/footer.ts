import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, MatDividerModule, MatIconModule, MatButtonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  socialLinks = [
    { name: 'YouTube', url: 'https://www.youtube.com/', icon: 'play_circle_outline' },
    { name: 'Instagram', url: 'https://www.instagram.com/', icon: 'camera_alt' },
    { name: 'Facebook', url: 'https://www.facebook.com/', icon: 'facebook' },
  ];

  navigateToSocial(url: string): void {
    window.open(url, '_blank');
  }
}
