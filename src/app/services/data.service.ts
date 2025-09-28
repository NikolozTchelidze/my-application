import { Injectable, inject, signal } from '@angular/core';
import { ProductsService } from './products.service';
import { UsersListService } from './users-list.service';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private productsService = inject(ProductsService);
  private usersListService = inject(UsersListService);

  // Signals for data state
  products = signal<any[]>([]);
  users = signal<any[]>([]);
  
  // Signals for loading states
  productsLoading = signal(false);
  usersLoading = signal(false);

  // Signals for error states
  productsError = signal<string | null>(null);
  usersError = signal<string | null>(null);

  // Load products data
  loadProducts() {
    this.productsLoading.set(true);
    this.productsError.set(null);
    
    this.productsService.getProducts().subscribe({
      next: (response: any) => {
        console.log('Products response:', response);
        this.products.set(response.products || []);
        this.productsLoading.set(false);
      },
      error: (error) => {
        console.error('Products error:', error);
        this.productsError.set(error.message || 'Failed to load products');
        this.productsLoading.set(false);
      }
    });
  }

  // Load users data
  loadUsers() {
    this.usersLoading.set(true);
    this.usersError.set(null);
    
    this.usersListService.getUsersList().subscribe({
      next: (response: any) => {
        console.log('Users response:', response);
        this.users.set(response.users || []);
        this.usersLoading.set(false);
      },
      error: (error) => {
        console.error('Users error:', error);
        this.usersError.set(error.message || 'Failed to load users');
        this.usersLoading.set(false);
      }
    });
  }

  // Clear products data
  clearProducts() {
    this.products.set([]);
    this.productsError.set(null);
  }

  // Clear users data
  clearUsers() {
    this.users.set([]);
    this.usersError.set(null);
  }
}
