import { Component, signal } from '@angular/core';

import { ProductService, Product } from './services/product.js';
import { ProductsListCommponent } from './components/products-list/products-list.js';
import { ProductsFormComponent, } from './components/products-form/products-form.js';
import { CommonModule } from '@angular/common';
import { ProductFilterComponent } from './components/product-filter/product-filter.js';

@Component({
  selector: 'app-root',
  imports: [ProductsListCommponent, ProductsFormComponent, CommonModule, ProductFilterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('gestion-producto');

   productos: Product[] = [];

  constructor (private productService: ProductService){
   // this.productService.cargarProductos().subscribe(
      (datos: Product[]) => {
        console.log('Productos cargados desde la API:', datos)
      }
    
  }
onProductoCreado(producto: any) {
  console.log('Producto recibido desde el formulario:', producto);
}

  
}