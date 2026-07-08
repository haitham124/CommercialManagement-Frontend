import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Product } from '../../models/product';
import { ProductService } from '../../services/product';
import { ProductFormComponent } from '../../components/product-form/product-form';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
  FormsModule,
  ProductFormComponent
  
  ],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;

  loading = false;
  showForm = false;
  search = '';

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {

    this.loading = true;

    this.productService.getAll().subscribe({

      next: (data: Product[]) => {

        this.products = data;
        this.filteredProducts = data;

        this.loading = false;

      },

      error: (err) => {

        console.error(err);

        this.loading = false;

      }

    });

  }

  refresh(): void {

    this.showForm = false;

    this.selectedProduct = null;

    this.loadProducts();


  }
addProduct(): void {

    this.selectedProduct = null;

    this.showForm = true;

}
edit(product: Product): void {

    this.selectedProduct = { ...product };

    this.showForm = true;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}

  delete(id: number): void {

    if (!confirm('Are you sure you want to delete this product?'))
      return;

    this.productService.delete(id).subscribe({

      next: () => {

        this.loadProducts();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  searchProducts(): void {

    if (this.search.trim() === '') {

      this.filteredProducts = this.products;

      return;

    }

    const keyword = this.search.toLowerCase();

    this.filteredProducts = this.products.filter(product =>

      product.reference.toLowerCase().includes(keyword) ||

      product.name.toLowerCase().includes(keyword) ||

      product.description.toLowerCase().includes(keyword)

    );

  }

}