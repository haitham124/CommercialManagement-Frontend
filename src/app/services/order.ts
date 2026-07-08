import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../environment';
import { Order } from '../models/order';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private api = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Order[]> {
  return this.http.get<Order[]>(this.api);
}

  getById(id:number){
    return this.http.get(`${this.api}/${id}`);
  }

  create(order:any){
    return this.http.post(this.api,order);
  }

  validate(id:number){
    return this.http.post(`${this.api}/${id}/validate`,{});
  }

  delete(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }

}