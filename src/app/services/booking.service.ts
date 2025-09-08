import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITicket, ITicketApiResponse } from '../types/ticket';
import { API_URL } from '../utils/constants';
import { HttpHeadersUtil } from '../utils/http-headers';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly apiUrl = API_URL;

  constructor(private http: HttpClient) { }

  getTickets(): Observable<ITicketApiResponse> {
    const headers = HttpHeadersUtil.getAuthHeaders();
    return this.http.get<ITicketApiResponse>(`${this.apiUrl}/tickets/my`, { headers });
  }

  createTicket(ticketData: ITicket): Observable<ITicketApiResponse> {
    const headers = HttpHeadersUtil.getAuthHeaders();
    return this.http.post<ITicketApiResponse>(`${this.apiUrl}/tickets`, ticketData, { headers });
  }

  deleteTicketById(id: string | null): Observable<ITicketApiResponse> {
    const headers = HttpHeadersUtil.getAuthHeaders();
    return this.http.delete<ITicketApiResponse>(`${this.apiUrl}/tickets/${id}`, { headers });
  }
}
