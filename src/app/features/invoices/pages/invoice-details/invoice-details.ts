
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { InvoiceDetails } from '../../../../core/domain/entities/invoice-details.entity';

import { InvoiceDetailsModel } from '../../models/invoice-details.model';

import { GetInvoiceDetailsUseCase } from '../../../../core/application/use-cases/get-invoice-details.usecase';

import { PaymentApiService } from '../../../../core/infrastructure/api/payment-api.service';

import { CreatePayment } from '../../../../core/domain/entities/payment.entity';

@Component({
  selector: 'app-invoice-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoice-details.html',
  styleUrl: './invoice-details.css'
})
export class InvoiceDetailsComponent implements OnInit {

  invoice: InvoiceDetailsModel | null = null;

  loading = false;
  savingPayment = false;

  errorMessage = '';
  paymentError = '';
  paymentSuccess = '';

  paymentDate = new Date().toISOString().substring(0, 10);
  paymentAmount: number | null = null;
  paymentMode = '';
  paymentDescription = '';

  private invoiceId = 0;

  constructor(
    private getInvoiceDetailsUseCase: GetInvoiceDetailsUseCase,
    private paymentApi: PaymentApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.invoiceId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!this.invoiceId || isNaN(this.invoiceId)) {
      this.errorMessage = 'Invalid Invoice ID';
      return;
    }

    this.loadInvoiceDetails(this.invoiceId);

  }

  // GET INVOICE DETAILS

  loadInvoiceDetails(id: number): void {

    this.loading = true;
    this.errorMessage = '';

    this.getInvoiceDetailsUseCase.execute(id).subscribe({

      next: (response) => {

        this.invoice = this.toModel(response);

        this.loading = false;

      },

      error: (error) => {

        console.error('Invoice Details Error:', error);

        this.loading = false;

        this.errorMessage =
          'Unable to load invoice details. Status: ' +
          (error.status ?? 'Unknown');

      }

    });

  }

  // DOMAIN ENTITY TO UI MODEL

  private toModel(
    invoice: InvoiceDetails
  ): InvoiceDetailsModel {

    const products = invoice.products.map(item => {

      const amount = item.product.rate * item.quantity;

      const gstAmount =
        amount * item.product.gst / 100;

      return {

        invoiceProductId: item.invoiceProductId,
        productId: item.productId,
        productName: item.product.productName,
        quantity: item.quantity,
        rate: item.product.rate,
        gst: item.product.gst,

        amount: Number(amount.toFixed(2)),

        gstAmount: Number(gstAmount.toFixed(2)),

        total: Number(
          (amount + gstAmount).toFixed(2)
        )

      };

    });

    const payments = invoice.payments.map(payment => ({
      paymentId: payment.paymentId,
      paymentDate: payment.paymentDate,
      paymentAmount: payment.paymentAmount,
      paymentMode: payment.paymentMode,
      description: payment.description
    }));

    const paidAmount = payments.reduce(
      (sum, payment) =>
        sum + Number(payment.paymentAmount || 0),
      0
    );

    return {

      invoiceId: invoice.invoiceId,
      invoiceDate: invoice.invoiceDate,
      totalAmount: invoice.totalAmount,

      customer: {
        customerId: invoice.customer.customerId,
        customerName: invoice.customer.customerName,
        emailAddress: invoice.customer.emailAddress,
        mobileNumber: invoice.customer.mobileNumber,
        city: invoice.customer.city
      },

      products,
      payments,

      paidAmount: Number(paidAmount.toFixed(2)),

      remainingAmount: Number(
        Math.max(
          0,
          invoice.totalAmount - paidAmount
        ).toFixed(2)
      )

    };

  }

  // PAYMENT CALCULATIONS

  get totalPaid(): number {

    return this.invoice?.paidAmount ?? 0;

  }

  get remainingAmount(): number {

    return this.invoice?.remainingAmount ?? 0;

  }

  // SAVE PAYMENT

  savePayment(): void {

    if (!this.invoice || this.savingPayment) {
      return;
    }

    this.paymentError = '';
    this.paymentSuccess = '';

    if (
      !this.paymentDate ||
      this.paymentAmount === null ||
      !Number.isFinite(Number(this.paymentAmount)) ||
      this.paymentAmount <= 0 ||
      !this.paymentMode
    ) {

      this.paymentError =
        'Please enter valid payment details';

      return;
    }

    if (this.paymentAmount > this.remainingAmount) {

      this.paymentError =
        'Payment amount cannot exceed remaining balance';

      return;
    }

    const payment: CreatePayment = {

      invoiceId: this.invoiceId,

      paymentDate: new Date(
        `${this.paymentDate}T00:00:00`
      ).toISOString(),

      paymentAmount: Number(this.paymentAmount),

      paymentMode: this.paymentMode,

      description: this.paymentDescription

    };

    this.savingPayment = true;

    this.paymentApi.create(payment).subscribe({

      next: () => {

        this.savingPayment = false;

        this.paymentSuccess =
          'Payment saved successfully!';

        this.paymentAmount = null;
        this.paymentMode = '';
        this.paymentDescription = '';

        this.loadInvoiceDetails(this.invoiceId);

      },

      error: (error) => {

        console.error('Payment Save Error:', error);

        this.savingPayment = false;

        this.paymentError =
          'Unable to save payment. Status: ' +
          (error.status ?? 'Unknown');

      }

    });

  }

  // BACK

  goBack(): void {

    this.router.navigate(['/invoices']);

  }

}
