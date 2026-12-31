
import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/pages/login/login';

import { InvoiceDetailsComponent }
from './features/invoices/pages/invoice-details/invoice-details';

import { CustomerList }
from './features/customers/pages/customer-list/customer-list';

import { CustomerForm }
from './features/customers/pages/customer-form/customer-form';

import { PaymentForm }
from './features/payments/pages/payment-form/payment-form';

import { InvoiceList }
from './features/invoices/pages/invoice-list/invoice-list';

import { InvoiceForm }
from './features/invoices/pages/invoice-form/invoice-form';

// STUDENT COMPONENTS
import { StudentListComponent }
from './features/student/pages/student-list/student-list';

import { StudentFormComponent }
from './features/student/pages/student-form/student-form';

import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  // CUSTOMER ROUTES

  {
    path: 'customers',
    component: CustomerList,
    canActivate: [authGuard]
  },

  {
    path: 'customers/add',
    component: CustomerForm,
    canActivate: [authGuard]
  },

  {
    path: 'customers/edit/:id',
    component: CustomerForm,
    canActivate: [authGuard]
  },

  // INVOICE ROUTES

  {
    path: 'invoices',
    component: InvoiceList,
    canActivate: [authGuard]
  },

  {
    path: 'invoices/add',
    component: InvoiceForm,
    canActivate: [authGuard]
  },

  {
    path: 'invoices/view/:id',
    component: InvoiceDetailsComponent,
    canActivate: [authGuard]
  },

  // PAYMENT ROUTES

  {
    path: 'payments/add/:invoiceId',
    component: PaymentForm,
    canActivate: [authGuard]
  },

  // STUDENT ROUTES

  {
    path: 'students',
    component: StudentListComponent,
    canActivate: [authGuard]
  },

  {
    path: 'students/add',
    component: StudentFormComponent,
    canActivate: [authGuard]
  },

  {
    path: 'students/edit/:id',
    component: StudentFormComponent,
    canActivate: [authGuard]
  },

  // WILDCARD ROUTE

  {
    path: '**',
    redirectTo: 'login'
  }

];
