
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CustomerRepository } from '../../domain/repositories/customer.repository';

@Injectable({
  providedIn: 'root'
})
export class DeleteCustomerUseCase {

  constructor(
    private customerRepository: CustomerRepository
  ) {}

  execute(id: number): Observable<unknown> {
    return this.customerRepository.delete(id);
  }
}
