import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/auth/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  http = inject(HttpClient);

  url = (path = '') => environment.apiUrl + '/auth' + path;

  login(data: LoginRequest): Observable<LoginResponse> {
    const body = new URLSearchParams();
    Object.entries(data).forEach(([key, value]) => {
      body.set(key, value);
    });

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    return this.http.post<LoginResponse>(this.url('/token'), body.toString(), { headers });
  }
}
