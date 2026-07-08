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

import { ClientService } from '../../services/client';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './client-form.html',
  styleUrl: './client-form.css'
})
export class ClientFormComponent implements OnChanges {

  @Input() clientToEdit: any = null;

  @Output() saved = new EventEmitter<void>();

  client = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  };

  constructor(private clientService: ClientService) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['clientToEdit'] && this.clientToEdit) {

      this.client = { ...this.clientToEdit };

    }

  }

  save(): void {

    if (this.client.id > 0) {

      this.clientService.update(this.client.id, this.client).subscribe({

        next: () => {

          alert('Client updated successfully.');

          this.saved.emit();

          this.clear();

        },

        error: (err) => {

          console.error(err);

          alert('Unable to update client.');

        }

      });

    }
    else {

      this.clientService.create(this.client).subscribe({

        next: () => {

          alert('Client added successfully.');

          this.saved.emit();

          this.clear();

        },

        error: (err) => {

          console.error(err);

          alert('Unable to save client.');

        }

      });

    }

  }

  clear(): void {

    this.client = {
      id: 0,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: ''
    };

  }

}