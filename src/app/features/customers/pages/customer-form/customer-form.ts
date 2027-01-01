
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
export class CustomerForm implements OnChanges {

  @Input() customerId: number | null = null;

  @Output() closeModal = new EventEmitter<void>();

  @Output() customerSaved =
    new EventEmitter<'created' | 'updated'>();

  customer: CustomerFormModel = this.emptyCustomer();

  isEditMode = false;
  loading = false;

  errorMessage = '';

  constructor(
    private createUseCase: CreateCustomerUseCase,
    private updateUseCase: UpdateCustomerUseCase,
    private getByIdUseCase: GetCustomerByIdUseCase,
    private cdr: ChangeDetectorRef
  ) {}

  private emptyCustomer(): CustomerFormModel {
    return {
      customerName: '',
      emailAddress: '',
      mobileNumber: '',
      city: ''
    };
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['customerId']) {

      this.isEditMode = this.customerId !== null;

      this.customer = this.emptyCustomer();
      this.errorMessage = '';

      if (this.customerId !== null) {
        this.loadCustomer(this.customerId);
      }
    }
  }

  // GET CUSTOMER

  loadCustomer(id: number): void {

    this.loading = true;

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

        console.error(error);

        this.errorMessage = 'Unable to load customer.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // SAVE CUSTOMER

  saveCustomer(): void {

    this.errorMessage = '';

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

    // UPDATE

    if (this.customerId !== null) {

      const dto: UpdateCustomerInputDto = {
        customerId: this.customerId,
        ...customerData
      };

      this.updateUseCase.execute(dto).subscribe({

        next: () => {

          this.loading = false;
          this.customerSaved.emit('updated');
        },

        error: (error) => {

          console.error(error);

          this.errorMessage = 'Unable to update customer.';

          this.loading = false;
          this.cdr.detectChanges();
        }
      });

    } else {

      // CREATE

      const dto: CreateCustomerInputDto = customerData;

      this.createUseCase.execute(dto).subscribe({

        next: () => {

          this.loading = false;
          this.customerSaved.emit('created');
        },

        error: (error) => {

          console.error(error);

          this.errorMessage = 'Unable to add customer.';

          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  // CLOSE

  cancel(): void {
    this.closeModal.emit();
  }
}
