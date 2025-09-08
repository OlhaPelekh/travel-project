import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITourApiResponse, ITourDetailApiResponse} from '../types/tour';
import { API_URL } from '../utils/constants';

@Injectable({
  providedIn: 'root'
})
export class TourService {
  private readonly apiUrl = API_URL;

  constructor(private http: HttpClient) {}

  getTours(page: number = 1, limit: number = 9): Observable<ITourApiResponse> {
    return this.http.get<ITourApiResponse>(`${this.apiUrl}/tours?page=${page}&limit=${limit}`);
  }

  filterTours(search: string, climate: string, duration: string, stars: string, page: number = 1, limit: number = 9): Observable<ITourApiResponse> {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (climate) params.append('climate', climate);
    if (duration) params.append('duration', duration);
    if (stars) params.append('stars', stars);
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    
    const url = `${this.apiUrl}/tours/filter?${params.toString()}`;
    console.log('Filter API URL:', url);
    
    return this.http.get<ITourApiResponse>(url);
  }
    
  getTourById(id: string | null): Observable<ITourDetailApiResponse> {
    return this.http.get<ITourDetailApiResponse>(`${this.apiUrl}/tours/${id}`);
  }
}
