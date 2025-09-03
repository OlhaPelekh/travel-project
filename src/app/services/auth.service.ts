import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { IUser, IUserApiResponse, IUserDetailApiResponse, IUserFromApi } from '../types/user';
import { HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { API_URL } from '../utils/constants';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = API_URL;
  private currentUserSubject = new BehaviorSubject<IUserFromApi | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const token = this.getToken();
    if (token) {
      this.getCurrentUser().subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.currentUserSubject.next(response.data);
          }
        },
        error: () => {
          this.logout();
        }
      });
    }
  }

  register(userData: IUser): Observable<IUserApiResponse> {
    return this.http.post<IUserApiResponse>(`${this.apiUrl}/users/register`, userData);
  }

  login(email: string, password: string): Observable<IUserDetailApiResponse> {
    return this.http.post<IUserDetailApiResponse>(`${this.apiUrl}/users/login`, { email, password })
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            this.currentUserSubject.next(response.data);
          }
        })
      );
  }

  getCurrentUser(): Observable<IUserDetailApiResponse> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get<IUserDetailApiResponse>(`${this.apiUrl}/users/me`, { headers });
  }

  logout(): void {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
