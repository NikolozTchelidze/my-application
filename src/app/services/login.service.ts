import { inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
 
  private authService = inject(AuthService);
  private apiService = inject(ApiService);

  login(username: string, password: string): Observable<any> {
    return this.apiService.post('auth/login', { username, password }).pipe(
      tap((response: any) => {
        // Store complete response and token in AuthService if login is successful
        if (response) {
          this.authService.token = response.accessToken;
          this.authService.saveLoginResponse(response);
        }
      }),
      catchError(error => {
        // Re-throw the error to be handled by the component
        return throwError(() => error);
      })
    );
  }
}