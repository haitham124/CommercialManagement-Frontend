import {
  Component,
  EventEmitter,
  Output,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent implements OnChanges {

  @Input() productToEdit: any = null;

  @Output() saved = new EventEmitter<void>();

  product = {

    id: 0,

    reference: '',

    name: '',

    description: '',

    priceHT: 0,

    stock: 0

  };

  constructor(private productService: ProductService) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['productToEdit'] && this.productToEdit) {

      this.product = { ...this.productToEdit };

    }

  }

  save(): void {

    if (this.product.id > 0) {

      this.productService.update(this.product.id, this.product).subscribe({

        next: () => {

          alert('Product updated successfully.');

          this.saved.emit();

          this.clear();

        },

        error: err => console.error(err)

      });

    } else {

      this.productService.create(this.product).subscribe({

        next: () => {

          alert('Product added successfully.');

          this.saved.emit();

          this.clear();

        },

        error: err => console.error(err)

      });

    }

  }

  clear(): void {

    this.product = {

      id: 0,

      reference: '',

      name: '',

      description: '',

      priceHT: 0,

      stock: 0

    };

  }

}