import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { AuthResponse } from '../../domain/entities/auth-response.entity';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { LoginInputDto } from '../dto/auth/login-input.dto';

@Injectable({
  providedIn: 'root'
})
export class LoginUseCase {

  constructor(
    private authRepository: AuthRepository
  ) {}

  execute(input: LoginInputDto): Observable<AuthResponse> {
    return this.authRepository.login(input);
  }
}