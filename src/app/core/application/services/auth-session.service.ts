import { Injectable } from '@angular/core';

import { LoginUseCase } from '../use-cases/login.usecase';
import { LoginInputDto } from '../dto/auth/login-input.dto';
import { TokenService } from '../../services/token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthSessionService {

  constructor(
    private loginUseCase: LoginUseCase,
    private tokenService: TokenService
  ) {}

  login(input: LoginInputDto) {
    return this.loginUseCase.execute(input);
  }

  saveSession(token: string, expiration: string): void {
    this.tokenService.setToken(token, expiration);
  }

  logout(): void {
    this.tokenService.clearToken();
  }

  isAuthenticated(): boolean {
    return !!this.tokenService.getToken() &&
      !this.tokenService.isTokenExpired();
  }
}