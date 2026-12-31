import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CustomerResponseDto } from '../dto/customer/customer-response.dto';
import { CreateCustomerRequestDto } from '../dto/customer/create-customer-request.dto';
import { UpdateCustomerRequestDto } from '../dto/customer/update-customer-request.dto';

@Injectable({
  providedIn: 'root'
})
export class CustomerApiService {

  private readonly apiUrl =
    'https://dummyapis.ciitstudent.com/api/customer';

  constructor(private http: HttpClient) {}

  getAll(): Observable<CustomerResponseDto[]> {
    return this.http.get<CustomerResponseDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<CustomerResponseDto> {
    return this.http.get<CustomerResponseDto>(
      `${this.apiUrl}/${id}`
    );
  }

  create(
    customer: CreateCustomerRequestDto
  ): Observable<unknown> {
    return this.http.post(this.apiUrl, customer);
  }

  update(
    id: number,
    customer: UpdateCustomerRequestDto
  ): Observable<unknown> {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      customer
    );
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}