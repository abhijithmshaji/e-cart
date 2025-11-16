import { Component, OnInit } from '@angular/core';
import { Product } from '../../service/products-service/product';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit {
  public products!: any[];
  constructor(private productService: Product) {}
  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (res:any) => {
        this.products = res
      },
    });
  }
}
