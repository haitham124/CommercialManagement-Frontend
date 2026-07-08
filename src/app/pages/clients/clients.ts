import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Client } from '../../models/client';
import { ClientService } from '../../services/client';

import { ClientFormComponent } from '../../components/client-form/client-form';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ClientFormComponent
  ],
  templateUrl: './clients.html',
  styleUrl: './clients.css'
})
export class ClientsComponent implements OnInit {

  clients: Client[] = [];
  filteredClients: Client[] = [];

  loading = false;
  showForm = false;
  search = '';

  selectedClient: Client | null = null;

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {

    this.loading = true;

    this.clientService.getAll().subscribe({

      next: (data: Client[]) => {

        this.clients = data;
        this.filteredClients = data;
        this.loading = false;

      },

      error: (err) => {

        console.error(err);
        this.loading = false;

      }

    });

  }

  addClient(): void {

    this.selectedClient = null;

    this.showForm = true;

  }

  edit(client: Client): void {

    this.selectedClient = { ...client };

    this.showForm = true;

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }

  refresh(): void {

    this.showForm = false;

    this.selectedClient = null;

    this.loadClients();

  }

  cancel(): void {

    this.showForm = false;

    this.selectedClient = null;

  }

  delete(id: number): void {

    if (!confirm('Are you sure you want to delete this client?')) {
      return;
    }

    this.clientService.delete(id).subscribe({

      next: () => {

        this.loadClients();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  searchClients(): void {

    if (this.search.trim() === '') {

      this.filteredClients = this.clients;

      return;

    }

    const keyword = this.search.toLowerCase();

    this.filteredClients = this.clients.filter(client =>

      client.firstName.toLowerCase().includes(keyword) ||

      client.lastName.toLowerCase().includes(keyword) ||

      client.email.toLowerCase().includes(keyword) ||

      client.phone.toLowerCase().includes(keyword) ||

      client.address.toLowerCase().includes(keyword)

    );

  }

}