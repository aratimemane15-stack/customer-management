import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { LoginRequestDto } from '../dto/auth/login-request.dto';
import { LoginResponseDto } from '../dto/auth/login-response.dto';

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {

  private readonly apiUrl =
    'https://dummyapis.ciitstudent.com/api/login';

  constructor(private http: HttpClient) {}

  login(
    credentials: LoginRequestDto
  ): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(
      this.apiUrl,
      credentials
    );
  }
}