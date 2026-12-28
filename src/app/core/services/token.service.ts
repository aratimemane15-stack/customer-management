
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private readonly TOKEN_KEY = 'access_token';
  private readonly EXPIRY_KEY = 'token_expiry';

  setToken(token: string, expiration: string): void {

    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.EXPIRY_KEY, expiration);
  }

  getToken(): string | null {

    return localStorage.getItem(this.TOKEN_KEY);
  }

  isTokenAvailable(): boolean {

    const token = this.getToken();
    const expiry = localStorage.getItem(this.EXPIRY_KEY);

    if (!token || !expiry) {
      return false;
    }

    return new Date(expiry).getTime() > Date.now();
  }

  removeToken(): void {

    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.EXPIRY_KEY);
  }
}
