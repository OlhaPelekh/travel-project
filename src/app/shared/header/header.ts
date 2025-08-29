import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-header',
  imports: [MatToolbarModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  constructor(private router: Router) { }

  public navigateToHome(): void {
    this.router.navigate(['']);
  }
  public navigateToBooking(): void {
    this.router.navigate(['booking']);
  }
  public navigateToUserInfo(): void {
    this.router.navigate(['user']);
  }
  public navigateToSignIn(): void {
    this.router.navigate(['signin']);
  }

  public user = {
    name: 'John Doe'
  };
}
