import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Customer } from '../../domain/entities/customer.entity';
import { CustomerRepository } from '../../domain/repositories/customer.repository';

@Injectable({
  providedIn: 'root'
})
export class GetCustomersUseCase {

  constructor(
    private customerRepository: CustomerRepository
  ) {}

  execute(): Observable<Customer[]> {
    return this.customerRepository.getAll();
  }
}