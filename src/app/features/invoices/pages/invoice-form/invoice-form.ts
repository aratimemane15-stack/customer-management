
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Customer } from '../../../../core/domain/entities/customer.entity';

import { CreateInvoiceInputDto } from '../../../../core/application/dto/invoice/create-invoice-input.dto';

import { GetCustomersUseCase } from '../../../../core/application/use-cases/get-customers.usecase';
import { CreateInvoiceUseCase } from '../../../../core/application/use-cases/create-invoice.usecase';

import { ProductApiService } from '../../../../core/infrastructure/api/product-api.service';

import {
  InvoiceFormModel,
  InvoiceItemModel,
  InvoiceProductModel
} from '../../models/invoice-form.model';

@Component({
  selector: 'app-invoice-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoice-form.html',
  styleUrl: './invoice-form.css'
})
export class InvoiceForm implements OnInit {

  customers: Customer[] = [];
  products: InvoiceProductModel[] = [];

  customerId = 0;

  invoiceDate = new Date().toISOString().substring(0, 10);

  invoiceItems: InvoiceItemModel[] = [
    { productId: 0, quantity: 1 }
  ];

  totalAmount = 0;

  loading = false;
  errorMessage = '';

  constructor(
    private getCustomersUseCase: GetCustomersUseCase,
    private createInvoiceUseCase: CreateInvoiceUseCase,
    private productApi: ProductApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
    this.loadProducts();
  }

  // LOAD CUSTOMERS

  loadCustomers(): void {

    this.getCustomersUseCase.execute().subscribe({

      next: (response) => {
        this.customers = response;
      },

      error: (error) => {
        console.error('Customer API Error:', error);
        this.errorMessage = 'Unable to load customers';
      }

    });

  }

  // LOAD PRODUCTS

  loadProducts(): void {

    this.productApi.getAll().subscribe({

      next: (response) => {
        this.products = response;
      },

      error: (error) => {
        console.error('Product API Error:', error);
        this.errorMessage = 'Unable to load products';
      }

    });

  }

  // ADD PRODUCT

  addProduct(): void {

    this.invoiceItems.push({
      productId: 0,
      quantity: 1
    });

  }

  // REMOVE PRODUCT

  removeProduct(index: number): void {

    if (this.invoiceItems.length > 1) {

      this.invoiceItems.splice(index, 1);

      this.calculateTotal();

    }

  }

  // GET PRODUCT

  getProduct(id: number): InvoiceProductModel | undefined {

    return this.products.find(
      product => product.productId === Number(id)
    );

  }

  // CALCULATE TOTAL

  calculateTotal(): void {

    let total = 0;

    for (const item of this.invoiceItems) {

      const product = this.getProduct(item.productId);

      if (product && item.quantity > 0) {

        const amount = product.rate * item.quantity;

        const gstAmount =
          amount * product.gst / 100;

        total += amount + gstAmount;

      }

    }

    this.totalAmount = Number(total.toFixed(2));

  }

  // SAVE INVOICE

  saveInvoice(): void {

    this.errorMessage = '';

    if (this.loading) {
      return;
    }

    if (!this.customerId) {

      this.errorMessage = 'Please select customer';
      return;

    }

    if (!this.invoiceDate) {

      this.errorMessage = 'Please select invoice date';
      return;

    }

    if (
      this.invoiceItems.some(
        item =>
          !item.productId ||
          !Number.isInteger(Number(item.quantity)) ||
          item.quantity <= 0
      )
    ) {

      this.errorMessage =
        'Please select valid products and quantities';

      return;

    }

    // CHECK DUPLICATE PRODUCTS

    const productIds = this.invoiceItems.map(
      item => Number(item.productId)
    );

    if (new Set(productIds).size !== productIds.length) {

      this.errorMessage = 'Duplicate products are not allowed';
      return;

    }

    // CHECK STOCK

    for (const item of this.invoiceItems) {

      const product = this.getProduct(item.productId);

      if (!product) {

        this.errorMessage = 'Invalid product selected';
        return;

      }

      if (item.quantity > product.stockQuantity) {

        this.errorMessage =
          `Available stock for ${product.productName} is ${product.stockQuantity}`;

        return;

      }

    }

    // FEATURE MODEL

    const formModel: InvoiceFormModel = {

      customerId: Number(this.customerId),

      invoiceDate: new Date(
        `${this.invoiceDate}T00:00:00`
      ).toISOString(),

      invoiceItems: this.invoiceItems.map(item => ({
        productId: Number(item.productId),
        quantity: Number(item.quantity)
      })),

      totalAmount: this.totalAmount

    };

    // APPLICATION INPUT DTO

    const invoiceInput: CreateInvoiceInputDto = {

      customerId: formModel.customerId,

      invoiceDate: formModel.invoiceDate,

      totalAmount: formModel.totalAmount,

      products: formModel.invoiceItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity
      }))

    };

    this.loading = true;

    this.createInvoiceUseCase.execute(invoiceInput).subscribe({

      next: (response) => {

        console.log('Invoice Created:', response);

        alert('Invoice created successfully!');

        this.router.navigate(['/invoices']);

      },

      error: (error) => {

        console.error('Invoice Create Error:', error);

        this.errorMessage =
          'Unable to create invoice. Status: ' +
          (error.status ?? 'Unknown');

        this.loading = false;

      }

    });

  }

  // CANCEL

  cancel(): void {

    this.router.navigate(['/invoices']);

  }

}
