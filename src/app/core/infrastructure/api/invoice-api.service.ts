
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { InvoiceDetailsResponseDto } from '../dto/invoice/invoice-details-response.dto';
import { InvoiceResponseDto } from '../dto/invoice/invoice-response.dto';
import { CreateInvoiceRequestDto } from '../dto/invoice/create-invoice-request.dto';

@Injectable({
  providedIn: 'root'
})
export class InvoiceApiService {

  private readonly apiUrl =
    'https://dummyapis.ciitstudent.com/api/invoice';

  private readonly detailsApiUrl =
    'https://dummyapis.ciitstudent.com/api/invoicewisealldetails';

  constructor(private http: HttpClient) {}

  // GET ALL INVOICES

  getAll(): Observable<InvoiceResponseDto[]> {
    return this.http.get<InvoiceResponseDto[]>(this.apiUrl);
  }

  // GET INVOICE BY ID

  getById(id: number): Observable<InvoiceResponseDto> {
    return this.http.get<InvoiceResponseDto>(
      `${this.apiUrl}/${id}`
    );
  }

  // GET INVOICE FULL DETAILS

  getDetailsById(
    id: number
  ): Observable<InvoiceDetailsResponseDto> {

    return this.http.get<InvoiceDetailsResponseDto>(
      `${this.detailsApiUrl}/${id}`
    );
  }

  // CREATE INVOICE

  create(invoice: CreateInvoiceRequestDto): Observable<unknown> {
    return this.http.post(this.apiUrl, invoice);
  }

}
