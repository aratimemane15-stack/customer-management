import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { PaymentResponseDto } from '../dto/payment/payment-response.dto';
import { CreatePaymentRequestDto } from '../dto/payment/create-payment-request.dto';

@Injectable({
  providedIn: 'root'
})
export class PaymentApiService {

  private readonly apiUrl =
    'https://dummyapis.ciitstudent.com/api';

  constructor(private http: HttpClient) {}

  getByInvoiceId(id: number): Observable<PaymentResponseDto[]> {
    return this.http.get<PaymentResponseDto[]>(
      `${this.apiUrl}/invoicewisepayments/${id}`
    );
  }

  create(
    payment: CreatePaymentRequestDto
  ): Observable<PaymentResponseDto> {
    return this.http.post<PaymentResponseDto>(
      `${this.apiUrl}/payinvoice`,
      payment
    );
  }
}