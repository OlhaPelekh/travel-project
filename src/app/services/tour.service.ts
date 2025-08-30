import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITourApiResponse, ITourDetailApiResponse} from '../types/tour';

@Injectable({
  providedIn: 'root'
})
export class TourService {
  private readonly apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getTours(): Observable<ITourApiResponse> {
    return this.http.get<ITourApiResponse>(`${this.apiUrl}/tours`);
  }

  filterTours(search: string, climate: string, duration: string, stars: string): Observable<ITourApiResponse> {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (climate) params.append('climate', climate);
    if (duration) params.append('duration', duration);
    if (stars) params.append('stars', stars);
    
    const url = `${this.apiUrl}/tours/filter${params.toString() ? '?' + params.toString() : ''}`;
    console.log('Filter API URL:', url);
    
    return this.http.get<ITourApiResponse>(url);
  }
    
  getTourById(id: string | null): Observable<ITourDetailApiResponse> {
    return this.http.get<ITourDetailApiResponse>(`${this.apiUrl}/tours/${id}`);
  }
}
