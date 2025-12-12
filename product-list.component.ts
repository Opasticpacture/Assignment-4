import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StoreService } from '../services/store.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private store: StoreService, private router: Router) {}

  ngOnInit(): void {
  this.store.getProducts().subscribe({
    next: (data) => {
      this.products = data;
      this.loading = false;
      this.error = '';
    },
    error: (err) => {
    console.error('GET PRODUCTS FAILED:', err);
    this.error = 'Failed to load products.';
    this.loading = false;
    }
  });
}


  buy(product: Product) {
  this.store.setSelectedProduct(product);

  this.store.selectProduct(product).subscribe({
    next: () => this.router.navigate(['/review']),
    error: (err) => {
      console.error(err);
      this.error = 'Could not select product. Backend might be off.';
    }
  });
  }
}