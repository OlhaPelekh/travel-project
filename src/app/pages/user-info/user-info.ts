import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { IUser, IUserDetailApiResponse } from '../../types/user';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-info',
  imports: [CommonModule, MatCardModule, MatDividerModule],
  templateUrl: './user-info.html',
  styleUrl: './user-info.css'
})
export class UserInfo implements OnInit {
  user: IUser | null = null;

  constructor(private userService: AuthService) {}

  ngOnInit(): void {
    this.loadUser();
  }

  private loadUser(): void {
    this.userService.getCurrentUser().subscribe({
      next: (response: IUserDetailApiResponse) => {
        if (response.success && response.data) {
          this.user = response.data;
        }
        console.log('Loaded user info:', response.data);
      },
      error: (error: IUserDetailApiResponse) => {
        console.error('Error loading user info:', error);
      }
    });
  }


}
