
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { InvoiceView } from '../../models/invoice-view.model';

import { GetInvoicesUseCase } from
'../../../../core/application/use-cases/get-invoices.usecase';

import { InvoiceForm } from '../invoice-form/invoice-form';

@Component({
  selector: 'app-invoice-list',
  standalone: true,
  imports: [CommonModule, RouterModule, InvoiceForm],
  templateUrl: './invoice-list.html',
  styleUrl: './invoice-list.css'
})
export class InvoiceList implements OnInit {

  invoices: InvoiceView[] = [];

  loading = false;
  errorMessage = '';
  successMessage = '';

  showInvoiceModal = false;

  constructor(
    private getInvoicesUseCase: GetInvoicesUseCase,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadInvoices();
  }

  loadInvoices(): void {

    this.loading = true;
    this.errorMessage = '';

    this.getInvoicesUseCase.execute().subscribe({

      next: response => {

        this.invoices = response.map(invoice => ({
          invoiceId: invoice.invoiceId,
          customerId: invoice.customerId,
          invoiceDate: invoice.invoiceDate,
          totalAmount: invoice.totalAmount
        }));

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: error => {

        console.error('Invoice API Error:', error);

        this.loading = false;

        this.errorMessage =
          'Unable to load invoices. Status: ' +
          (error.status ?? 'Unknown');

        this.cdr.detectChanges();
      }
    });
  }

  addInvoice(): void {
    this.showInvoiceModal = true;
  }

  closeInvoiceModal(): void {
    this.showInvoiceModal = false;
  }

  onInvoiceSaved(): void {

    this.showInvoiceModal = false;

    this.successMessage =
      'Invoice created successfully!';

    this.loadInvoices();
  }

  onInvoiceCancelled(): void {
    this.closeInvoiceModal();
  }

  viewInvoice(id: number): void {
    this.router.navigate(['/invoices/view', id]);
  }

  logout(): void {

    localStorage.removeItem('access_token');
    localStorage.removeItem('token_expiry');

    this.router.navigate(['/login']);
  }
}
