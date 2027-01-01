import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { routes } from './app.routes';

// Domain Repositories
import { CustomerRepository }
from './core/domain/repositories/customer.repository';

import { AuthRepository }
from './core/domain/repositories/auth.repository';

import { InvoiceRepository }
from './core/domain/repositories/invoice.repository';

import { PaymentRepository }
from './core/domain/repositories/payment.repository';

import { ProductRepository }
from './core/domain/repositories/product.repository';

import { StudentRepository }
from './core/domain/repositories/student.repository';

// Infrastructure Repository Implementations
import { CustomerRepositoryImpl }
from './core/infrastructure/repositories/customer.repository.impl';

import { AuthRepositoryImpl }
from './core/infrastructure/repositories/auth.repository.impl';

import { InvoiceRepositoryImpl }
from './core/infrastructure/repositories/invoice.repository.impl';

import { PaymentRepositoryImpl }
from './core/infrastructure/repositories/payment.repository.impl';

import { ProductRepositoryImpl }
from './core/infrastructure/repositories/product.repository.impl';

import { StudentRepositoryImpl }
from './core/infrastructure/repositories/student.repository.impl';

// Interceptor
import { authInterceptor }
from './core/interceptors/auth.interceptor';


export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideRouter(routes),

    provideHttpClient(
      withInterceptors([authInterceptor])
    ),

    // Customer Dependency Injection
    {
      provide: CustomerRepository,
      useClass: CustomerRepositoryImpl
    },

    // Authentication Dependency Injection
    {
      provide: AuthRepository,
      useClass: AuthRepositoryImpl
    },

    // Invoice Dependency Injection
    {
      provide: InvoiceRepository,
      useClass: InvoiceRepositoryImpl
    },

    // Payment Dependency Injection
    {
      provide: PaymentRepository,
      useClass: PaymentRepositoryImpl
    },

    // Product Dependency Injection
    {
      provide: ProductRepository,
      useClass: ProductRepositoryImpl
    },

    // Student Dependency Injection
    {
      provide: StudentRepository,
      useClass: StudentRepositoryImpl
    }

  ]

};
