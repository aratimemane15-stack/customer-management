
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { InvoiceDetails } from '../../domain/entities/invoice-details.entity';

import { InvoiceRepository } from '../../domain/repositories/invoice.repository';

@Injectable({
  providedIn: 'root'
})
export class GetInvoiceDetailsUseCase {

  private readonly invoiceRepository = inject(InvoiceRepository);

  execute(id: number): Observable<InvoiceDetails> {

    return this.invoiceRepository.getDetailsById(id);

  }

}
