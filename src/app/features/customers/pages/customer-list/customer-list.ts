
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { GetCustomersUseCase } from
  '../../../../core/application/use-cases/get-customers.usecase';

import { DeleteCustomerUseCase } from
  '../../../../core/application/use-cases/delete-customer.usecase';

import { CustomerViewModel } from
  '../../models/customer-view.model';

import { CustomerForm } from
  '../customer-form/customer-form';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, RouterModule, CustomerForm],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css'
})
export class CustomerList implements OnInit {

  customers: CustomerViewModel[] = [];

  loading = false;
  errorMessage = '';
  successMessage = '';

  showCustomerModal = false;
  selectedCustomerId: number | null = null;

  constructor(
    private getCustomersUseCase: GetCustomersUseCase,
    private deleteCustomerUseCase: DeleteCustomerUseCase,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  // GET CUSTOMERS

  loadCustomers(): void {

    this.loading = true;
    this.errorMessage = '';

    this.getCustomersUseCase.execute().subscribe({

      next: (response) => {

        this.customers = response.map(customer => ({
          customerId: customer.customerId,
          customerName: customer.customerName,
          emailAddress: customer.emailAddress,
          mobileNumber: customer.mobileNumber,
          city: customer.city
        }));

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Get Customers Error:', error);

        this.errorMessage = 'Unable to load customers.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }

  // ADD CUSTOMER MODAL

  addCustomer(): void {

    this.successMessage = '';
    this.errorMessage = '';

    this.selectedCustomerId = null;
    this.showCustomerModal = true;
  }

  // EDIT CUSTOMER MODAL

  editCustomer(id: number): void {

    this.successMessage = '';
    this.errorMessage = '';

    this.selectedCustomerId = id;
    this.showCustomerModal = true;
  }

  // CLOSE MODAL

  closeCustomerModal(): void {

    this.showCustomerModal = false;
    this.selectedCustomerId = null;
  }

  // CUSTOMER SAVED

  onCustomerSaved(action: 'created' | 'updated'): void {

    this.closeCustomerModal();

    this.successMessage = action === 'created'
      ? 'Customer added successfully!'
      : 'Customer updated successfully!';

    this.loadCustomers();
  }

  // DELETE CUSTOMER

  deleteCustomer(id: number): void {

    if (!confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    this.deleteCustomerUseCase.execute(id).subscribe({

      next: () => {

        this.successMessage = 'Customer deleted successfully!';

        this.loadCustomers();
      },

      error: (error) => {

        console.error('Delete Customer Error:', error);

        this.errorMessage = 'Unable to delete customer.';

        this.cdr.detectChanges();
      }
    });
  }

  // LOGOUT

  logout(): void {
    this.router.navigate(['/login']);
  }
}
