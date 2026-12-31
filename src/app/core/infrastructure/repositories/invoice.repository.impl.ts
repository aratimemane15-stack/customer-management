
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import {
  Invoice,
  CreateInvoice
} from '../../domain/entities/invoice.entity';

import { InvoiceDetails } from '../../domain/entities/invoice-details.entity';

import { InvoiceRepository } from '../../domain/repositories/invoice.repository';

import { InvoiceApiService } from '../api/invoice-api.service';

import { InvoiceMapper } from '../mappers/invoice.mapper';

@Injectable({
  providedIn: 'root'
})
export class InvoiceRepositoryImpl extends InvoiceRepository {

  constructor(
    private invoiceApi: InvoiceApiService
  ) {
    super();
  }

  getAll(): Observable<Invoice[]> {
    return this.invoiceApi.getAll().pipe(
      map(response => InvoiceMapper.toDomainList(response))
    );
  }

  getById(id: number): Observable<Invoice> {
    return this.invoiceApi.getById(id).pipe(
      map(response => InvoiceMapper.toDomain(response))
    );
  }

  getDetailsById(id: number): Observable<InvoiceDetails> {
    return this.invoiceApi.getDetailsById(id).pipe(
      map(response => InvoiceMapper.detailsToDomain(response))
    );
  }

  create(invoice: CreateInvoice): Observable<unknown> {
    return this.invoiceApi.create(
      InvoiceMapper.toCreateDto(invoice)
    );
  }
}
