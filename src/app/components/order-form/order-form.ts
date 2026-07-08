import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ClientService } from '../../services/client';
import { ProductService } from '../../services/product';
import { OrderService } from '../../services/order';

import { Client } from '../../models/client';
import { Product } from '../../models/product';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './order-form.html',
  styleUrl: './order-form.css'
})
export class OrderFormComponent implements OnInit {

  @Output() saved = new EventEmitter<void>();

  clients: Client[] = [];

  products: Product[] = [];

  order = {

    clientId: 0,

    orderLines: [
      {
        productId: 0,
        quantity: 1
      }
    ]

  };

  constructor(
    private clientService: ClientService,
    private productService: ProductService,
    private orderService: OrderService
  ) { }

  ngOnInit(): void {

    this.clientService.getAll().subscribe(data => {
      this.clients = data;
    });

    this.productService.getAll().subscribe(data => {
      this.products = data;
    });

  }

  addLine(): void {

    this.order.orderLines.push({

      productId: 0,

      quantity: 1

    });

  }

  removeLine(index: number): void {

    this.order.orderLines.splice(index, 1);

  }

  save(): void {

    this.orderService.create(this.order).subscribe({

      next: () => {

        alert('Order created successfully.');

        this.saved.emit();

        this.clear();

      },

      error: err => console.error(err)

    });

  }

  clear(): void {

    this.order = {

      clientId: 0,

      orderLines: [
        {
          productId: 0,
          quantity: 1
        }
      ]

    };

  }

}