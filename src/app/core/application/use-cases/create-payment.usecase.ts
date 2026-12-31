import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CreatePaymentInputDto } from '../dto/payment/create-payment-input.dto';

import { CreatePayment } from '../../domain/entities/payment.entity';

import { PaymentRepository } from '../../domain/repositories/payment.repository';

@Injectable({
  providedIn: 'root'
})
export class CreatePaymentUseCase {

  constructor(
    private paymentRepository: PaymentRepository
  ) {}

  execute(payment: CreatePaymentInputDto): Observable<unknown> {

    const paymentEntity: CreatePayment = {
      invoiceId: payment.invoiceId,
      paymentDate: payment.paymentDate,
      paymentAmount: payment.paymentAmount,
      paymentMode: payment.paymentMode,
      description: payment.description
    };

    return this.paymentRepository.create(paymentEntity);
  }
}