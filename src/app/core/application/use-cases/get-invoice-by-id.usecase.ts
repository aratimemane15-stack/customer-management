import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Invoice } from '../../domain/entities/invoice.entity';
import { InvoiceRepository } from '../../domain/repositories/invoice.repository';

@Injectable({
  providedIn: 'root'
})
export class GetInvoiceByIdUseCase {

  constructor(
    private invoiceRepository: InvoiceRepository
  ) {}

  execute(id: number): Observable<Invoice> {
    return this.invoiceRepository.getById(id);
  }
}