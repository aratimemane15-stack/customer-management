import { Observable } from 'rxjs';
import { Customer } from '../entities/customer.entity';

export abstract class CustomerRepository {

  abstract getAll(): Observable<Customer[]>;

  abstract getById(id: number): Observable<Customer>;

  abstract create(customer: Customer): Observable<unknown>;

  abstract update(
    id: number,
    customer: Customer
  ): Observable<unknown>;

  abstract delete(id: number): Observable<unknown>;
}