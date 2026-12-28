
import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/pages/login/login';

import { CustomerList } from './features/customers/pages/customer-list/customer-list';

import { CustomerForm } from './features/customers/pages/customer-form/customer-form';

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

  {
    path: '**',
    redirectTo: 'login'
  }

];
