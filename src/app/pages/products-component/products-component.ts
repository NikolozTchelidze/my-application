import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-component',
  imports: [CommonModule],
  templateUrl: './products-component.html',
  styleUrl: './products-component.scss'
})
export class ProductsComponent implements OnInit {
  private productsService = inject(ProductsService);
  products = signal<any[]>([]);
  
  ngOnInit() {
    this.productsService.getProducts().subscribe((response: any) => {
      console.log(response);
      // The API returns an object with a 'products' array
      this.products.set(response.products || []);
    });
  }
}
