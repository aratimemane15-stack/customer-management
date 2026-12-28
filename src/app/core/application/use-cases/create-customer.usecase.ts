
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Customer } from '../../domain/entities/customer.entity';
import { CustomerRepository } from '../../domain/repositories/customer.repository';

@Injectable({
  providedIn: 'root'
})
export class CreateCustomerUseCase {

  constructor(
    private customerRepository: CustomerRepository
  ) {}

  execute(customer: Customer): Observable<unknown> {
    return this.customerRepository.create(customer);
  }
}
