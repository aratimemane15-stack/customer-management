import { Observable } from 'rxjs';

import { Invoice, CreateInvoice } from '../entities/invoice.entity';
import { InvoiceDetails } from '../entities/invoice-details.entity';

import { CreateInvoiceInputDto } from '../../application/dto/invoice/create-invoice-input.dto';

export abstract class InvoiceRepository {

  abstract getAll(): Observable<Invoice[]>;

  abstract getById(id: number): Observable<Invoice>;

  abstract getDetailsById(id: number): Observable<InvoiceDetails>;

  abstract create(invoice: CreateInvoiceInputDto): Observable<unknown>;

}