import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Customer } from '../../domain/entities/customer.entity';
import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { CustomerApiService } from '../api/customer-api.service';

@Injectable({
  providedIn: 'root'
})
export class CustomerRepositoryImpl extends CustomerRepository {

  constructor(private customerApi: CustomerApiService) {
    super();
  }

  getAll(): Observable<Customer[]> {
    return this.customerApi.getAll();
  }

  getById(id: number): Observable<Customer> {
    return this.customerApi.getById(id);
  }

  create(customer: Customer): Observable<unknown> {
    return this.customerApi.create(customer);
  }

  update(id: number, customer: Customer): Observable<unknown> {
    return this.customerApi.update(id, customer);
  }

  delete(id: number): Observable<unknown> {
    return this.customerApi.delete(id);
  }
}