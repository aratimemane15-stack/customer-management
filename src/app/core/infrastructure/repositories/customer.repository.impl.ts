import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import {
  Customer,
  CustomerData
} from '../../domain/entities/customer.entity';

import { CustomerRepository } from '../../domain/repositories/customer.repository';

import { CustomerApiService } from '../api/customer-api.service';

import { CustomerMapper } from '../mappers/customer.mapper';

@Injectable({
  providedIn: 'root'
})
export class CustomerRepositoryImpl extends CustomerRepository {

  constructor(
    private customerApi: CustomerApiService
  ) {
    super();
  }

  getAll(): Observable<Customer[]> {
    return this.customerApi.getAll().pipe(
      map(response => CustomerMapper.toDomainList(response))
    );
  }

  getById(id: number): Observable<Customer> {
    return this.customerApi.getById(id).pipe(
      map(response => CustomerMapper.toDomain(response))
    );
  }

  create(customer: CustomerData): Observable<unknown> {
    return this.customerApi.create(
      CustomerMapper.toCreateDto(customer)
    );
  }

  update(
    id: number,
    customer: CustomerData
  ): Observable<unknown> {
    return this.customerApi.update(
      id,
      CustomerMapper.toUpdateDto(customer)
    );
  }

  delete(id: number): Observable<unknown> {
    return this.customerApi.delete(id);
  }
}