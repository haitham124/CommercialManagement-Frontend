import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Order } from '../../models/order';

import { OrderService } from '../../services/order';

import { OrderFormComponent } from '../../components/order-form/order-form';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    OrderFormComponent
  ],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class OrdersComponent implements OnInit {

  orders: Order[] = [];

  filteredOrders: Order[] = [];

  loading = false;

  showForm = false;

  search = '';

  constructor(private orderService: OrderService) { }

  ngOnInit(): void {

    this.loadOrders();

  }

  loadOrders(): void {

    this.loading = true;

    this.orderService.getAll().subscribe({

      next: (data: any) => {

        this.orders = data;

        this.filteredOrders = data;

        this.loading = false;

      },

      error: (err) => {

        console.error(err);

        this.loading = false;

      }

    });

  }

  refresh(): void {

    this.loadOrders();

    this.showForm = false;

  }

  toggleForm(): void {

    this.showForm = !this.showForm;

  }

  delete(id: number): void {

    if (!confirm('Are you sure you want to delete this order?'))
      return;

    this.orderService.delete(id).subscribe({

      next: () => {

        this.loadOrders();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  validate(id: number): void {

    if (!confirm('Validate this order?'))
      return;

    this.orderService.validate(id).subscribe({

      next: () => {

        this.loadOrders();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  searchOrders(): void {

    if (this.search.trim() === '') {

      this.filteredOrders = this.orders;

      return;

    }

    const keyword = this.search.toLowerCase();

    this.filteredOrders = this.orders.filter(order =>

      order.number.toLowerCase().includes(keyword) ||

      order.client?.firstName.toLowerCase().includes(keyword) ||

      order.client?.lastName.toLowerCase().includes(keyword)

    );

  }

}