
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Customer } from './src/app/core/domain/entities/customer.entity';

import { CreateCustomerUseCase } from './src/app/core/application/use-cases/create-customer.usecase';

import { UpdateCustomerUseCase } from './src/app/core/application/use-cases/update-customer.usecase';

import { GetCustomerByIdUseCase } from './src/app/core/application/use-cases/get-customer-by-id.usecase';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css'
})
export class CustomerForm implements OnInit {

  customer: Customer = {
    customerId: 0,
    customerName: '',
    emailAddress: '',
    mobileNumber: '',
    city: ''
  };

  customerId: number | null = null;

  isEditMode = false;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private createUseCase: CreateCustomerUseCase,
    private updateUseCase: UpdateCustomerUseCase,
    private getByIdUseCase: GetCustomerByIdUseCase,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.customerId = Number(id);
      this.isEditMode = true;
      this.loadCustomer(this.customerId);
    }

  }

  // GET CUSTOMER BY ID

  loadCustomer(id: number): void {

    this.loading = true;
    this.errorMessage = '';

    this.getByIdUseCase.execute(id).subscribe({

      next: (response) => {

        console.log('Customer API Response:', response);

        this.customer = {
          customerId: response.customerId,
          customerName: response.customerName ?? '',
          emailAddress: response.emailAddress ?? '',
          mobileNumber: response.mobileNumber ?? '',
          city: response.city ?? ''
        };

        this.loading = false;
        this.cdr.detectChanges();

        console.log('Customer Form Data:', this.customer);

      },

      error: (error) => {

        console.error('Get Customer Error:', error);

        this.loading = false;

        this.errorMessage =
          'Unable to load customer. Status: ' + error.status;

        this.cdr.detectChanges();

      }

    });

  }

  // ADD / UPDATE CUSTOMER

  saveCustomer(): void {

    this.errorMessage = '';

    if (
      !this.customer.customerName.trim() ||
      !this.customer.emailAddress.trim() ||
      !this.customer.mobileNumber.trim() ||
      !this.customer.city.trim()
    ) {

      this.errorMessage = 'Please fill all fields';
      return;

    }

    this.loading = true;

    if (this.isEditMode && this.customerId !== null) {

      console.log('Updating Customer:', this.customer);

      this.updateUseCase.execute(
        this.customerId,
        this.customer
      ).subscribe({

        next: (response) => {

          console.log('Update Success:', response);

          this.loading = false;

          alert('Customer updated successfully!');

          this.router.navigate(['/customers']);

        },

        error: (error) => {

          console.error('Update API Error:', error);

          this.errorMessage =
            'Unable to update customer. Status: ' + error.status;

          this.loading = false;
          this.cdr.detectChanges();

        }

      });

    } else {

      const { customerId, ...newCustomer } = this.customer;

      console.log('Creating Customer:', newCustomer);

      this.createUseCase.execute(
        newCustomer as Customer
      ).subscribe({

        next: (response) => {

          console.log('Create Success:', response);

          this.loading = false;

          alert('Customer added successfully!');

          this.router.navigate(['/customers']);

        },

        error: (error) => {

          console.error('Create API Error:', error);

          this.errorMessage =
            'Unable to add customer. Status: ' + error.status;

          this.loading = false;
          this.cdr.detectChanges();

        }

      });

    }

  }

  // CANCEL

  cancel(): void {
    this.router.navigate(['/customers']);
  }

}
