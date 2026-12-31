import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CreateInvoiceInputDto } from '../dto/invoice/create-invoice-input.dto';

import { InvoiceRepository } from '../../domain/repositories/invoice.repository';

@Injectable({
  providedIn: 'root'
})
export class CreateInvoiceUseCase {

  constructor(
    private invoiceRepository: InvoiceRepository
  ) {}

  execute(invoice: CreateInvoiceInputDto): Observable<unknown> {
    return this.invoiceRepository.create(invoice);
  }
}