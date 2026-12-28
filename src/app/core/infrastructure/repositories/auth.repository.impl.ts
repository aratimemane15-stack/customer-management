
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Employee } from '../../domain/entities/employee.entity';
import { AuthResponse } from '../../domain/entities/auth-response.entity';

import { AuthRepository } from '../../domain/repositories/auth.repository';
import { AuthApiService } from '../api/auth-api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthRepositoryImpl extends AuthRepository {

  constructor(
    private authApi: AuthApiService
  ) {
    super();
  }

  login(employee: Employee): Observable<AuthResponse> {

    return this.authApi.login(employee);
  }
}
