import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreService } from '../services/store.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review.component.html',
  styleUrl: './review.component.css'
})
export class ReviewComponent implements OnInit {
  product: Product | null = null;
  message = '';

  constructor(private store: StoreService) {}

  ngOnInit(): void {
    this.store.getSelectedProduct().subscribe({
      next: (data) => (this.product = data),
      error: () => (this.product = null)
    });
  }

  submitOrder() {
    this.store.submitOrder({ product: this.product }).subscribe({
      next: (res) => (this.message = res.message),
      error: () => (this.message = 'Order failed.')
    });
  }
}
