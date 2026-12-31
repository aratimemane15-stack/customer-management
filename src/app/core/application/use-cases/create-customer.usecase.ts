import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { CreateCustomerInputDto } from '../dto/customer/create-customer-input.dto';

@Injectable({
  providedIn: 'root'
})
export class CreateCustomerUseCase {

  constructor(
    private customerRepository: CustomerRepository
  ) {}

  execute(
    input: CreateCustomerInputDto
  ): Observable<unknown> {
    return this.customerRepository.create(input);
  }
}