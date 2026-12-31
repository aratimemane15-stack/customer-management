import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private readonly TOKEN_KEY = 'access_token';
  private readonly EXPIRY_KEY = 'token_expiration';

  // SAVE TOKEN

  setToken(token: string, expiration: string): void {
    sessionStorage.setItem(this.TOKEN_KEY, token);
    sessionStorage.setItem(this.EXPIRY_KEY, expiration);
  }

  // GET TOKEN

  getToken(): string | null {
    return sessionStorage.getItem(this.TOKEN_KEY);
  }

  // CHECK TOKEN EXPIRED

  isTokenExpired(): boolean {

    const token = this.getToken();

    if (!token) {
      return true;
    }

    const expiration = sessionStorage.getItem(this.EXPIRY_KEY);

    if (!expiration) {
      return true;
    }

    const expiryTime = new Date(expiration).getTime();

    if (
      Number.isNaN(expiryTime) ||
      expiryTime <= Date.now()
    ) {
      this.clearToken();
      return true;
    }

    return false;
  }

  // CHECK TOKEN AVAILABLE

  isTokenAvailable(): boolean {
    return !this.isTokenExpired();
  }

  // CLEAR TOKEN

  clearToken(): void {
    sessionStorage.removeItem(this.TOKEN_KEY);
    sessionStorage.removeItem(this.EXPIRY_KEY);
  }
}