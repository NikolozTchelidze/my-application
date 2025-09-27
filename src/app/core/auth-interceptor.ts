import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  const auth = inject(AuthService);
  const token = auth.token;
  
  let authRequest = req;
  
  // Only add Authorization header if token exists
  if (token) {
    authRequest = req.clone({
      setHeaders: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
  
  return next(authRequest);
};
