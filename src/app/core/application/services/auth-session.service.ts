
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { TokenService } from '../../services/token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthSessionService {

  constructor(
    private tokenService: TokenService,
    private router: Router
  ) {}

  logout(): void {
    this.tokenService.removeToken();
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.tokenService.isTokenAvailable();
  }
}
