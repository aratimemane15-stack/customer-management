
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { CreateCustomerUseCase } from
  '../../../../core/application/use-cases/create-customer.usecase';

import { UpdateCustomerUseCase } from
  '../../../../core/application/use-cases/update-customer.usecase';

import { GetCustomerByIdUseCase } from
  '../../../../core/application/use-cases/get-customer-by-id.usecase';

import { CreateCustomerInputDto } from
  '../../../../core/application/dto/customer/create-customer-input.dto';

import { UpdateCustomerInputDto } from
  '../../../../core/application/dto/customer/update-customer-input.dto';

import { CustomerFormModel } from
  '../../models/customer-form.model';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css'
})
export class CustomerForm implements OnInit {

  customer: CustomerFormModel = {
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

    if (id !== null) {

      const parsedId = Number(id);

      if (
        !Number.isInteger(parsedId) ||
        parsedId <= 0
      ) {
        this.errorMessage = 'Invalid customer ID.';
        return;
      }

      this.customerId = parsedId;
      this.isEditMode = true;

      this.loadCustomer(parsedId);
    }
  }

  // GET CUSTOMER BY ID

  loadCustomer(id: number): void {

    this.loading = true;
    this.errorMessage = '';

    this.getByIdUseCase.execute(id).subscribe({

      next: (response) => {

        this.customer = {
          customerName: response.customerName ?? '',
          emailAddress: response.emailAddress ?? '',
          mobileNumber: response.mobileNumber ?? '',
          city: response.city ?? ''
        };

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Get Customer Error:', error);

        this.errorMessage =
          'Unable to load customer.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // CREATE / UPDATE CUSTOMER

  saveCustomer(): void {

    this.errorMessage = '';
    this.successMessage = '';

    const customerData: CustomerFormModel = {
      customerName: this.customer.customerName.trim(),
      emailAddress: this.customer.emailAddress.trim(),
      mobileNumber: this.customer.mobileNumber.trim(),
      city: this.customer.city.trim()
    };

    if (
      !customerData.customerName ||
      !customerData.emailAddress ||
      !customerData.mobileNumber ||
      !customerData.city
    ) {

      this.errorMessage = 'Please fill all fields.';
      return;
    }

    this.loading = true;

    // UPDATE CUSTOMER

    if (
      this.isEditMode &&
      this.customerId !== null
    ) {

      const dto: UpdateCustomerInputDto = {
        customerId: this.customerId,
        ...customerData
      };

      this.updateUseCase.execute(dto).subscribe({

        next: () => {

          this.successMessage =
            'Customer updated successfully!';

          this.router.navigate(['/customers']);
        },

        error: (error) => {

          console.error('Update Customer Error:', error);

          this.errorMessage =
            'Unable to update customer.';

          this.loading = false;
          this.cdr.detectChanges();
        }
      });

    } else {

      // CREATE CUSTOMER

      const dto: CreateCustomerInputDto = customerData;

      this.createUseCase.execute(dto).subscribe({

        next: () => {

          this.successMessage =
            'Customer added successfully!';

          this.router.navigate(['/customers']);
        },

        error: (error) => {

          console.error('Create Customer Error:', error);

          this.errorMessage =
            'Unable to add customer.';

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
