import { Observable } from 'rxjs';
import { Customer, CustomerData } from '../entities/customer.entity';

export abstract class CustomerRepository {
  abstract getAll(): Observable<Customer[]>;

  abstract getById(id: number): Observable<Customer>;

  abstract create(customer: CustomerData): Observable<unknown>;

  abstract update(
    id: number,
    customer: CustomerData
  ): Observable<unknown>;

  abstract delete(id: number): Observable<unknown>;
}