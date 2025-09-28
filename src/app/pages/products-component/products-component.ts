import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-component',
  imports: [CommonModule],
  templateUrl: './products-component.html',
  styleUrl: './products-component.scss'
})
export class ProductsComponent {
  private dataService = inject(DataService);
  
  // Access signals from the shared data service
  products = this.dataService.products;
  productsLoading = this.dataService.productsLoading;
  productsError = this.dataService.productsError;
}
