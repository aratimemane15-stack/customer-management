
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Customer } from '../../domain/entities/customer.entity';
import { CustomerRepository } from '../../domain/repositories/customer.repository';

@Injectable({
  providedIn: 'root'
})
export class UpdateCustomerUseCase {

  constructor(
    private customerRepository: CustomerRepository
  ) {}

  execute(
    id: number,
    customer: Customer
  ): Observable<unknown> {

    return this.customerRepository.update(id, customer);
  }
}
