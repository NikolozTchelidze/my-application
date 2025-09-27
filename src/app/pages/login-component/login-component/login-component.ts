import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../../services/login.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss'
})
export class LoginComponent {
  loginService = inject(LoginService);
  router = inject(Router);
  // Signals for form data
  username = signal('');
  password = signal('');
  rememberMe = signal(false);
  isLoading = signal(false);
  errorMessage = signal('');

  // Computed signals for validation
  isUsernameValid = computed(() => {
    const username = this.username();
    return username.length >= 3;
  });

  isPasswordValid = computed(() => {
    return this.password().length >= 8;
  });

  isFormValid = computed(() => {
    return this.isUsernameValid() && this.isPasswordValid();
  });

  // Computed signal for username error message
  usernameError = computed(() => {
    const username = this.username();
    if (!username) return 'Username is required';
    if (!this.isUsernameValid()) return 'Username must be at least 3 characters';
    return '';
  });

  // Computed signal for password error message
  passwordError = computed(() => {
    const password = this.password();
    if (!password) return 'Password is required';
    if (!this.isPasswordValid()) return 'Password must be at least 8 characters';
    return '';
  });

  onUsernameChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.username.set(target.value);
  }

  onPasswordChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.password.set(target.value);
  }

  onRememberMeChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.rememberMe.set(target.checked);
  }

  onSubmit() {
    if (!this.isFormValid()) {
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.loginService.login(this.username(), this.password()).subscribe({
      next: (response) => {
        // Login successful - navigate to home page
        this.router.navigate(['/home']);
        this.isLoading.set(false);
      },
      error: (error) => {
        // Handle login error
        this.errorMessage.set(error.error?.message || 'Login failed. Please try again.');
        this.isLoading.set(false);
      }
    });
  }
}
