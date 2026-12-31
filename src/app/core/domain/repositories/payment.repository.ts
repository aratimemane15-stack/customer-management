import { Observable } from 'rxjs';

import {
  Payment,
  CreatePayment
} from '../entities/payment.entity';

export abstract class PaymentRepository {

  abstract create(payment: CreatePayment): Observable<Payment>;

  abstract getByInvoiceId(invoiceId: number): Observable<Payment[]>;

}