import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header-component',
  imports: [CommonModule],
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss'
})
export class HeaderComponent {
  @Input() isLoggedIn = false;
  @Input() userData: any = null;
  @Input() userEmail = '';
  @Input() fullName = '';

  private router = inject(Router);
  private authService = inject(AuthService);

  logout() {
    this.authService.clearUserData();
    this.router.navigate(['/login']);
  }
}
