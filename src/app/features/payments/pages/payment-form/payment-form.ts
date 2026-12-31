
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { CreatePaymentModel } from '../../models/create-payment.model';

import { CreatePaymentInputDto } from '../../../../core/application/dto/payment/create-payment-input.dto';

import { CreatePaymentUseCase } from '../../../../core/application/use-cases/create-payment.usecase';

@Component({
  selector: 'app-payment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-form.html',
  styleUrl: './payment-form.css'
})
export class PaymentForm implements OnInit {

  invoiceId = 0;

  paymentDate = new Date().toISOString().substring(0, 10);

  payment: CreatePaymentModel = {
    invoiceId: 0,
    paymentDate: '',
    paymentAmount: 0,
    paymentMode: '',
    description: ''
  };

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private createPaymentUseCase: CreatePaymentUseCase,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.invoiceId = Number(
      this.route.snapshot.paramMap.get('invoiceId')
    );

    if (!this.invoiceId || isNaN(this.invoiceId)) {
      this.errorMessage = 'Invalid Invoice ID';
      return;
    }

    this.payment.invoiceId = this.invoiceId;
  }

  savePayment(): void {

    this.errorMessage = '';

    if (
      !this.payment.paymentAmount ||
      this.payment.paymentAmount <= 0 ||
      !this.payment.paymentMode ||
      !this.paymentDate
    ) {
      this.errorMessage = 'Please enter valid payment details';
      return;
    }

    const paymentData: CreatePaymentInputDto = {

      invoiceId: this.invoiceId,

      paymentDate: new Date(
        `${this.paymentDate}T00:00:00`
      ).toISOString(),

      paymentAmount: Number(this.payment.paymentAmount),

      paymentMode: this.payment.paymentMode,

      description: this.payment.description

    };

    this.loading = true;

    this.createPaymentUseCase.execute(paymentData).subscribe({

      next: (response) => {

        console.log('Payment Saved:', response);

        this.loading = false;

        this.successMessage = 'Payment saved successfully!';

        this.cdr.detectChanges();

        this.router.navigate([
          '/invoices/view',
          this.invoiceId
        ]);

      },

      error: (error) => {

        console.error('Payment Save Error:', error);

        this.loading = false;

        this.errorMessage =
          'Unable to save payment. Status: ' + error.status;

        this.cdr.detectChanges();

      }

    });

  }

  goBack(): void {
    this.router.navigate(['/invoices']);
  }

}
