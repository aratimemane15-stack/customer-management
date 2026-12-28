
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import {
  provideRouter
} from '@angular/router';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { routes } from './app.routes';

// Repositories
import { CustomerRepository }
from './core/domain/repositories/customer.repository';

import { CustomerRepositoryImpl }
from './core/infrastructure/repositories/customer.repository.impl';

import { AuthRepository }
from './core/domain/repositories/auth.repository';

import { AuthRepositoryImpl }
from './core/infrastructure/repositories/auth.repository.impl';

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

    {
      provide: CustomerRepository,
      useClass: CustomerRepositoryImpl
    },

    {
      provide: AuthRepository,
      useClass: AuthRepositoryImpl
    }

  ]

};
