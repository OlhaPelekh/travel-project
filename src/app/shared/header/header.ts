import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';
import { IUserFromApi } from '../../types/user';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  currentUser$: Observable<IUserFromApi | null>;

  constructor(private router: Router, private authService: AuthService) { 
    this.currentUser$ = this.authService.currentUser$;
  }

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

  public navigateToSignUp(): void {
    this.router.navigate(['signup']);
  }

  public logout(): void {
    this.authService.logout();
    this.router.navigate(['signin']);
  }

  public isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
}
