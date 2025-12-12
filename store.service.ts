import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

getProducts() {
  return this.http.get<Product[]>(`http://localhost:3000/api/products`);
}

  selectProduct(product: Product): Observable<any> {
    return this.http.post(`${this.apiUrl}/select-product`, product);
  }

  getSelectedProduct(): Observable<Product | null> {
    return this.http.get<Product | null>(`${this.apiUrl}/selected-product`);
  }

  submitOrder(orderData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/submit-order`, orderData);
  }

  private selected: Product | null = null;

setSelectedProduct(p: Product) {
  this.selected = p;
}

getSelectedFromMemory() {
  return this.selected;
}

}
