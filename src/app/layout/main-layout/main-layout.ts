import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HeaderComponent } from '../header-component/header-component';

@Component({
  selector: 'app-main-layout',
  imports: [CommonModule, RouterOutlet, HeaderComponent],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss'
})
export class MainLayoutComponent implements OnInit {
  private authService = inject(AuthService);
  
  isLoggedIn = false;
  userData: any = null;
  userEmail = '';
  fullName = '';

  ngOnInit() {
    this.loadUserData();
  }

  private loadUserData() {
    this.userData = this.authService.getLoginResponse();
    if (this.userData) {
      this.isLoggedIn = true;
      this.userEmail = this.userData.email || '';
      this.fullName = this.userData.firstName && this.userData.lastName 
        ? `${this.userData.firstName} ${this.userData.lastName}` 
        : this.userData.username || '';
    }
  }
}
