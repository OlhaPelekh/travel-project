import { HttpHeaders } from '@angular/common/http';

export class HttpHeadersUtil {
  static getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
}
