
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Employee } from '../../domain/entities/employee.entity';
import { AuthResponse } from '../../domain/entities/auth-response.entity';
import { AuthRepository } from '../../domain/repositories/auth.repository';

@Injectable({
  providedIn: 'root'
})
export class LoginUseCase {

  constructor(
    private authRepository: AuthRepository
  ) {}

  execute(employee: Employee): Observable<AuthResponse> {

    return this.authRepository.login(employee);
  }
}
