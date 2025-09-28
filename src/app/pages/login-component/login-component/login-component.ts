import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../../services/login.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss'
})
export class LoginComponent implements OnInit {
  loginService = inject(LoginService);
  router = inject(Router);
  private fb = inject(FormBuilder);
  
  loginForm!: FormGroup;
  isLoading = false;
  errorMessage = '';

  ngOnInit() {
    this.createForm();
  }

  createForm() {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rememberMe: [false]
    });
  }


  // Validation helper methods
  getUsernameError(): string {
    const username = this.loginForm.get('username');
    if (username?.errors?.['required']) {
      return 'Username is required';
    }
    if (username?.errors?.['minlength']) {
      return 'Username must be at least 3 characters';
    }
    return '';
  }

  getPasswordError(): string {
    const password = this.loginForm.get('password');
    if (password?.errors?.['required']) {
      return 'Password is required';
    }
    if (password?.errors?.['minlength']) {
      return 'Password must be at least 8 characters';
    }
    return '';
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const { username, password } = this.loginForm.value;

    this.loginService.login(username, password).subscribe({
      next: (response) => {
        // Login successful - navigate to home page
        this.router.navigate(['/home']);
        this.isLoading = false;
      },
      error: (error) => {
        // Handle login error
        this.errorMessage = error.error?.message || 'Login failed. Please try again.';
        this.isLoading = false;
      }
    });
  }
}
