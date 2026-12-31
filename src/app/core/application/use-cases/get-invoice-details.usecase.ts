import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { InvoiceDetails } from '../../domain/entities/invoice-details.entity';
import { InvoiceRepository } from '../../domain/repositories/invoice.repository';

@Injectable({
  providedIn: 'root'
})
export class GetInvoiceDetailsUseCase {

  constructor(
    private invoiceRepository: InvoiceRepository
  ) {}

  execute(id: number): Observable<InvoiceDetails> {
    return this.invoiceRepository.getDetailsById(id);
  }
}