import { Component , input} from '@angular/core';
import {  Product, ProductService } from '../../services/product';
import { ProductsCardCommponent } from '../products-card/products-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-list',
  imports: [ProductsCardCommponent, CommonModule ],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})

export class ProductsListCommponent {

  productos: Product[] = [];

constructor(private productService: ProductService) {
    this.productService.productos$.subscribe(productos => {
    this.productos = productos;
      console.log('Productos recibidos:', productos);
    });
  }
}
