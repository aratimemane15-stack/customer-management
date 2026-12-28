
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Customer } from '../../../../core/domain/entities/customer.entity';

import { CreateCustomerUseCase } from '../../../../core/application/use-cases/create-customer.usecase';

import { UpdateCustomerUseCase } from '../../../../core/application/use-cases/update-customer.usecase';

import { GetCustomerByIdUseCase } from '../../../../core/application/use-cases/get-customer-by-id.usecase';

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
    private router: Router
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

    console.log('Loading Customer ID:', id);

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

        console.log('Customer Form Data:', this.customer);

        this.loading = false;

      },

      error: (error) => {

        console.error('Get Customer Error:', error);

        this.errorMessage =
          'Unable to load customer. Status: ' + error.status;

        this.loading = false;

      },

      complete: () => {

        console.log('Get Customer Completed');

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

      // UPDATE CUSTOMER

      console.log('Updating Customer:', this.customer);

      this.updateUseCase.execute(
        this.customerId,
        this.customer
      ).subscribe({

        next: (response) => {

          console.log('Update Success:', response);

          alert('Customer updated successfully!');

          this.router.navigate(['/customers']);

        },

        error: (error) => {

          console.error('Update API Error:', error);

          this.errorMessage =
            'Unable to update customer. Status: ' + error.status;

          this.loading = false;

        }

      });

    } else {

      // ADD CUSTOMER

      const { customerId, ...newCustomer } = this.customer;

      console.log('Creating Customer:', newCustomer);

      this.createUseCase.execute(
        newCustomer as Customer
      ).subscribe({

        next: (response) => {

          console.log('Create Success:', response);

          alert('Customer added successfully!');

          this.router.navigate(['/customers']);

        },

        error: (error) => {

          console.error('Create API Error:', error);

          this.errorMessage =
            'Unable to add customer. Status: ' + error.status;

          this.loading = false;

        }

      });

    }

  }

  // CANCEL

  cancel(): void {

    this.router.navigate(['/customers']);

  }

}
