
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  Subject,
  of,
  switchMap,
  catchError,
  finalize,
  takeUntil
} from 'rxjs';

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
export class InvoiceDetailsComponent implements OnInit, OnDestroy {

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

  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly getInvoiceDetailsUseCase: GetInvoiceDetailsUseCase,
    private readonly paymentApi: PaymentApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  // INITIALIZE

  ngOnInit(): void {

    this.route.paramMap.pipe(

      takeUntil(this.destroy$),

      switchMap(params => {

        const id = Number(params.get('id'));

        this.invoice = null;
        this.errorMessage = '';
        this.paymentError = '';
        this.paymentSuccess = '';

        if (!Number.isInteger(id) || id <= 0) {

          this.loading = false;
          this.errorMessage = 'Invalid Invoice ID';

          return of(null);
        }

        this.invoiceId = id;
        this.loading = true;

        this.cdr.detectChanges();

        return this.getInvoiceDetailsUseCase.execute(id).pipe(

          catchError(error => {

            console.error('Invoice Details API Error:', error);

            this.errorMessage =
              'Unable to load invoice details. Status: ' +
              (error.status ?? 'Unknown');

            return of(null);

          }),

          finalize(() => {

            this.loading = false;
            this.cdr.detectChanges();

          })

        );

      })

    ).subscribe(response => {

      if (!response) {

        this.invoice = null;
        this.cdr.detectChanges();

        return;
      }

      try {

        console.log('Invoice Response:', response);

        this.invoice = this.toModel(response);

        console.log('Mapped Invoice:', this.invoice);

      } catch (error) {

        console.error('Invoice Mapping Error:', error);

        this.invoice = null;

        this.errorMessage =
          'Unable to process invoice details.';

      }

      this.cdr.detectChanges();

    });

  }

  // MAP API RESPONSE TO UI MODEL

  private toModel(invoice: InvoiceDetails): InvoiceDetailsModel {

    const products = (invoice.products ?? []).map(item => {

      const rate = Number(item.product?.rate ?? 0);

      const gst = Number(item.product?.gst ?? 0);

      const quantity = Number(item.quantity ?? 0);

      const amount = rate * quantity;

      const gstAmount = amount * gst / 100;

      return {

        invoiceProductId: item.invoiceProductId,

        productId: item.productId,

        productName: item.product?.productName ?? '',

        quantity,

        rate,

        gst,

        amount: Number(amount.toFixed(2)),

        gstAmount: Number(gstAmount.toFixed(2)),

        total: Number(
          (amount + gstAmount).toFixed(2)
        )

      };

    });

    const payments = (invoice.payments ?? []).map(payment => ({

      paymentId: payment.paymentId,

      paymentDate: payment.paymentDate,

      paymentAmount: Number(payment.paymentAmount ?? 0),

      paymentMode: payment.paymentMode ?? '',

      description: payment.description ?? ''

    }));

    const paidAmount = payments.reduce(

      (sum, payment) =>
        sum + payment.paymentAmount,

      0

    );

    const totalAmount = Number(invoice.totalAmount ?? 0);

    return {

      invoiceId: invoice.invoiceId,

      invoiceDate: invoice.invoiceDate,

      totalAmount,

      customer: {

        customerId: invoice.customer?.customerId ?? invoice.customerId,

        customerName: invoice.customer?.customerName ?? '',

        emailAddress: invoice.customer?.emailAddress ?? '',

        mobileNumber: invoice.customer?.mobileNumber ?? '',

        city: invoice.customer?.city ?? ''

      },

      products,

      payments,

      paidAmount: Number(paidAmount.toFixed(2)),

      remainingAmount: Number(

        Math.max(
          0,
          totalAmount - paidAmount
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

    const amount = Number(this.paymentAmount);

    if (
      !this.paymentDate ||
      this.paymentAmount === null ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !this.paymentMode
    ) {

      this.paymentError =
        'Please enter valid payment details';

      return;

    }

    if (amount > this.remainingAmount) {

      this.paymentError =
        'Payment amount cannot exceed remaining balance';

      return;

    }

    const payment: CreatePayment = {

      invoiceId: this.invoiceId,

      paymentDate: new Date(
        `${this.paymentDate}T00:00:00`
      ).toISOString(),

      paymentAmount: amount,

      paymentMode: this.paymentMode,

      description: this.paymentDescription

    };

    this.savingPayment = true;

    this.paymentApi.create(payment).pipe(

      takeUntil(this.destroy$),

      finalize(() => {

        this.savingPayment = false;

        this.cdr.detectChanges();

      })

    ).subscribe({

      next: () => {

        this.paymentSuccess =
          'Payment saved successfully!';

        this.paymentAmount = null;

        this.paymentMode = '';

        this.paymentDescription = '';

        this.loadAfterPayment();

      },

      error: error => {

        console.error('Payment Save Error:', error);

        this.paymentError =
          'Unable to save payment. Status: ' +
          (error.status ?? 'Unknown');

      }

    });

  }

  // REFRESH INVOICE AFTER PAYMENT

  private loadAfterPayment(): void {

    this.loading = true;

    this.getInvoiceDetailsUseCase.execute(this.invoiceId).pipe(

      takeUntil(this.destroy$),

      finalize(() => {

        this.loading = false;

        this.cdr.detectChanges();

      })

    ).subscribe({

      next: response => {

        this.invoice = this.toModel(response);

      },

      error: error => {

        console.error('Invoice Refresh Error:', error);

        this.errorMessage =
          'Unable to refresh invoice details.';

      }

    });

  }

  // BACK TO INVOICE LIST

  goBack(): void {

    this.router.navigate(['/invoices']);

  }

  // DESTROY

  ngOnDestroy(): void {

    this.destroy$.next();

    this.destroy$.complete();

  }

}
