
import { Routes } from '@angular/router';

import { LoginComponent }
from './features/auth/pages/login/login';

import { DashboardHomeComponent }
from './features/dashboard/pages/dashboard-home/dashboard-home';

import { DashboardLayout }
from './shared/layout/dashboard-layout/dashboard-layout';

import { InvoiceDetailsComponent }
from './features/invoices/pages/invoice-details/invoice-details';

import { CustomerList }
from './features/customers/pages/customer-list/customer-list';

import { PaymentForm }
from './features/payments/pages/payment-form/payment-form';

import { InvoiceList }
from './features/invoices/pages/invoice-list/invoice-list';

import { StudentListComponent }
from './features/student/pages/student-list/student-list';

import { ProductList }
from './features/products/pages/product-list/product-list';

import { authGuard }
from './core/guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: '',
    component: DashboardLayout,
    canActivate: [authGuard],

    children: [

      {
        path: 'dashboard',
        component: DashboardHomeComponent
      },

      {
        path: 'customers',
        component: CustomerList
      },

      {
        path: 'invoices',
        component: InvoiceList
      },

      {
        path: 'invoices/view/:id',
        component: InvoiceDetailsComponent
      },

      {
        path: 'payments/add/:invoiceId',
        component: PaymentForm
      },

      {
        path: 'students',
        component: StudentListComponent
      },

      // PRODUCT
      {
        path: 'products',
        component: ProductList
      }

    ]
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];
