import { Component, inject, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/components/table-component/table-component';

@Component({
  selector: 'app-products-component',
  imports: [CommonModule, TableComponent],
  templateUrl: './products-component.html',
  styleUrl: './products-component.scss'
})
export class ProductsComponent implements OnInit {
  private dataService = inject(DataService);
  
  // Access signals from the shared data service
  products = this.dataService.products;
  productsLoading = this.dataService.productsLoading;
  productsError = this.dataService.productsError;

  // Define table columns
  columns = ['id', 'title', 'description', 'price', 'category', 'brand', 'stock'];

  ngOnInit() {
    // Load products data when component initializes
    if (this.products().length === 0 && !this.productsLoading()) {
      console.log('Loading products on component init...');
      this.dataService.loadProducts();
    }
  }

  // Load products method
  loadProducts() {
    console.log('Manually loading products...');
    this.dataService.loadProducts();
  }
}
