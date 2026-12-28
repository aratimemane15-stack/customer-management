
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Customer } from '../../domain/entities/customer.entity';
import { CustomerRepository } from '../../domain/repositories/customer.repository';

@Injectable({
  providedIn: 'root'
})
export class GetCustomerByIdUseCase {

  constructor(
    private customerRepository: CustomerRepository
  ) {}

  execute(id: number): Observable<Customer> {
    return this.customerRepository.getById(id);
  }
}
