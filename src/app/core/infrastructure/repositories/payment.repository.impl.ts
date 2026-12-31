import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import {
  Payment,
  CreatePayment
} from '../../domain/entities/payment.entity';

import { PaymentRepository } from '../../domain/repositories/payment.repository';

import { PaymentApiService } from '../api/payment-api.service';

import { PaymentMapper } from '../mappers/payment.mapper';

@Injectable({
  providedIn: 'root'
})
export class PaymentRepositoryImpl extends PaymentRepository {

  constructor(
    private paymentApi: PaymentApiService
  ) {
    super();
  }

  create(payment: CreatePayment): Observable<Payment> {

    return this.paymentApi.create(
      PaymentMapper.toCreateDto(payment)
    ).pipe(
      map(response => PaymentMapper.toDomain(response))
    );
  }

  getByInvoiceId(invoiceId: number): Observable<Payment[]> {

    return this.paymentApi.getByInvoiceId(invoiceId).pipe(
      map(response => PaymentMapper.toDomainList(response))
    );
  }
}