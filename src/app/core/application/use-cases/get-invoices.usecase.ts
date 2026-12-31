import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Invoice } from '../../domain/entities/invoice.entity';
import { InvoiceRepository } from '../../domain/repositories/invoice.repository';

@Injectable({
  providedIn: 'root'
})
export class GetInvoicesUseCase {

  constructor(
    private invoiceRepository: InvoiceRepository
  ) {}

  execute(): Observable<Invoice[]> {
    return this.invoiceRepository.getAll();
  }
}