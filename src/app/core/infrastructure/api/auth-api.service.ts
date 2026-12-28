
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Employee } from '../../domain/entities/employee.entity';
import { AuthResponse } from '../../domain/entities/auth-response.entity';

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {

  private readonly apiUrl =
    'https://dummyapis.ciitstudent.com/api/login';

  constructor(private http: HttpClient) {}

  login(employee: Employee): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      this.apiUrl,
      employee
    );
  }
}
