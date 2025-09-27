import { Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  public set token(token: string | null) {
    if(token === null){
      localStorage.removeItem('token');
    }else{
      localStorage.setItem('token', token);
    }
  }

  public get token() {
    return localStorage.getItem('token');
  }

  // Save complete login response to localStorage
  public saveLoginResponse(response: any): void {
    localStorage.setItem('userData', JSON.stringify(response));
  }

  // Get complete login response from localStorage
  public getLoginResponse(): any {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  }

  // Clear all user data from localStorage
  public clearUserData(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
  }

  // Check if user is logged in
  public isLoggedIn(): boolean {
    return !!this.token && !!this.getLoginResponse();
  }

}