import { Injectable } from '@angular/core';
import { PaymentRepository } from '../../domain/repositories/payment.repository';

@Injectable({
  providedIn: 'root'
})
export class GetInvoicePaymentsUseCase {

  constructor(private paymentRepository: PaymentRepository) {}

  execute(invoiceId: number) {
    return this.paymentRepository.getByInvoiceId(invoiceId);
  }

}