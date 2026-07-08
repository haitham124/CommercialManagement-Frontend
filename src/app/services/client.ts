import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Client } from '../models/client';
import { environment } from '../environment';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private api = `${environment.apiUrl}/clients`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<Client[]> {
    return this.http.get<Client[]>(this.api);
  }

  get(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.api}/${id}`);
  }

  create(client: any) {
    return this.http.post(this.api, client);
  }

  update(id: number, client: any) {
    return this.http.put(`${this.api}/${id}`, client);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}