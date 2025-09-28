import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-home-component',
  imports: [CommonModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss'
})
export class HomeComponent implements OnInit {
  router = inject(Router);
  private authService = inject(AuthService);
  private dataService = inject(DataService);
  ngOnInit() {
    // Load user data from localStorage
    this.loadUserDataFromStorage();
  }
// Signals for user data
  userData = signal<any>(null);
  userEmail = signal('');
  userPassword = signal('');
  fullName = signal('');
  isLoggedIn = signal(false);
  
  private loadUserDataFromStorage() {
    const userData = this.authService.getLoginResponse();
    if (userData) {
      this.userData.set(userData);
      this.userEmail.set(userData.email || '');
      this.userPassword.set(userData.password || '');
      this.fullName.set(userData.firstName && userData.lastName ? `${userData.firstName} ${userData.lastName}` : userData.username || '');
      this.isLoggedIn.set(true);
    }
  }
  
  

  // Computed signals
  welcomeMessage = computed(() => {
    const fullName = this.fullName();
    return fullName ? `Welcome, ${fullName}!` : 'Welcome to Home Page!';
  });

  userInfo = computed(() => {
    return {
      email: this.userEmail(),
      password: this.userPassword(),
      fullName: this.fullName(),
      isLoggedIn: this.isLoggedIn()
    };
  });

  getProducts() {
    this.dataService.loadProducts();
    this.router.navigate(['/products']);
  }

  // Method to get current time
  getCurrentTime() {
    return new Date().toLocaleString();
  }

  getUsersList() {
    this.dataService.loadUsers();
    this.router.navigate(['/users-list']);
  }

}
