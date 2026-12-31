import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { UpdateCustomerInputDto } from '../dto/customer/update-customer-input.dto';

@Injectable({
  providedIn: 'root'
})
export class UpdateCustomerUseCase {

  constructor(
    private customerRepository: CustomerRepository
  ) {}

  execute(
    input: UpdateCustomerInputDto
  ): Observable<unknown> {
    const { customerId, ...customerData } = input;

    return this.customerRepository.update(
      customerId,
      customerData
    );
  }
}