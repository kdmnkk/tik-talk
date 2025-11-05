import { inject, Injectable } from '@angular/core';
import { AuthApiService } from '../api/auth.api.service';
import { LoginRequest, LoginResponse } from '../models/auth/auth.model';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  api = inject(AuthApiService);
  router = inject(Router);

  login(data: LoginRequest): void {
    this.api.login(data).subscribe({
      next: (res: LoginResponse) => {
        localStorage.setItem('token', res.access_token);
        this.router.navigate(['']);
      },
      error: (err: HttpErrorResponse) => {
        alert(err.status + ' ' + (err.error.detail || ''));
      }
    })
  }
}
