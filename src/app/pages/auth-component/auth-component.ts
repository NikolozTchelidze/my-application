import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './auth-component.html',
  styleUrl: './auth-component.scss'
})
export class AuthComponent {
   fullName = signal('');
   email = signal('');
   password = signal('');
   confirmPassword = signal('');
   authService = inject(AuthService);
   router = inject(Router);

   isFullNameValid = computed(() => {
    return this.fullName().trim().length < 2;
   });
   isEmailValid = computed(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return !emailRegex.test(this.email());
   });
   isPasswordValid = computed(() => {
    return this.password().length < 8;
   });
   isConfirmPasswordValid = computed(() => {
    return this.confirmPassword() !== this.password() && this.confirmPassword().length > 0;
   });
   isFormValid = computed(() => {
    return !this.isFullNameValid() && !this.isEmailValid() && !this.isPasswordValid() && !this.isConfirmPasswordValid();
   });

  onSubmit() {
    if(this.isFormValid()) {
      console.log('Registration data:', {
        fullName: this.fullName(),
        email: this.email(),
        password: this.password()
      });
      this.router.navigate(['/home'], {
        queryParams: {
          email: this.email(),
          fullName: this.fullName(),
          password: this.password()
        }
      });
    } else {
      console.log('Form validation failed');
    }
  }

  onEmailChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.email.set(target.value);
  }
  onPasswordChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.password.set(target.value);
  } 
  onFullNameChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.fullName.set(target.value);
  }
  onConfirmPasswordChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.confirmPassword.set(target.value);
  }

} 
