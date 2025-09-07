import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITicket, ITicketApiResponse } from '../types/ticket';
import { API_URL } from '../utils/constants';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly apiUrl = API_URL;

  constructor(private http: HttpClient) { }

  getTicketsByUserId(userId: string | null): Observable<ITicketApiResponse> {
    return this.http.get<ITicketApiResponse>(`${this.apiUrl}/tickets/${userId}`);
  }

  createTicket(ticketData: ITicket): Observable<ITicketApiResponse> {
    return this.http.post<ITicketApiResponse>(`${this.apiUrl}/tickets`, ticketData);
  }

  deleteTicketById(id: string | null): Observable<ITicketApiResponse> {
    return this.http.delete<ITicketApiResponse>(`${this.apiUrl}/tickets/${id}`);
  }
}
