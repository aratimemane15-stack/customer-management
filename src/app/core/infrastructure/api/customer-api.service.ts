
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Customer } from '../../domain/entities/customer.entity';

@Injectable({
  providedIn: 'root'
})
export class CustomerApiService {

  private readonly apiUrl =
    'https://dummyapis.ciitstudent.com/api/customer';

  constructor(private http: HttpClient) {}

  // GET All Customers
  getAll(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl);
  }

  // GET Customer By ID
  getById(id: number): Observable<Customer> {
    return this.http.get<Customer>(
      `${this.apiUrl}/${id}`
    );
  }

  // POST Customer
  create(customer: Customer): Observable<unknown> {
    return this.http.post(this.apiUrl, customer);
  }

  // PUT Customer
  update(
    id: number,
    customer: Customer
  ): Observable<unknown> {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      customer
    );
  }

  // DELETE Customer
  delete(id: number): Observable<unknown> {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}
