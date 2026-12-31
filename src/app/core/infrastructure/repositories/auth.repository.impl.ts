import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { AuthRepository } from '../../domain/repositories/auth.repository';
import { Employee } from '../../domain/entities/employee.entity';
import { AuthResponse } from '../../domain/entities/auth-response.entity';

import { AuthApiService } from '../api/auth-api.service';
import { AuthMapper } from '../mappers/auth.mapper';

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
    return this.authApi.login(employee).pipe(
      map(response => AuthMapper.toDomain(response))
    );
  }
}