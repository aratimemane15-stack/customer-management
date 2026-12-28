
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { Customer } from '../../../../core/domain/entities/customer.entity';

import { GetCustomersUseCase } from '../../../../core/application/use-cases/get-customers.usecase';

import { DeleteCustomerUseCase } from '../../../../core/application/use-cases/delete-customer.usecase';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css'
})
export class CustomerList implements OnInit {

  customers: Customer[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private getCustomersUseCase: GetCustomersUseCase,
    private deleteCustomerUseCase: DeleteCustomerUseCase,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {

    this.loading = true;
    this.errorMessage = '';

    this.getCustomersUseCase.execute().subscribe({

      next: (response) => {

        console.log('API Response:', response);

        this.customers = [...response];

        this.loading = false;

        console.log('Total:', this.customers.length);

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('API Error:', error);

        this.loading = false;
        this.errorMessage = error.message;

        this.cdr.detectChanges();

      },

      complete: () => {

        console.log('Customer API Completed');

      }

    });

  }

  addCustomer(): void {
    this.router.navigate(['/customers/add']);
  }

  editCustomer(id: number): void {
    this.router.navigate(['/customers/edit', id]);
  }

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
        console.error('Delete API Error:', error);
        this.errorMessage = 'Unable to delete customer.';
      }

    });

  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('token_expiry');
    this.router.navigate(['/login']);
  }

}
