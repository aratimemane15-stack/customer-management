
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { LoginUseCase } from '../../../../core/application/use-cases/login.usecase';
import { TokenService } from '../../../../core/services/token.service';

import { Employee } from '../../../../core/domain/entities/employee.entity';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  employee: Employee = {
    employeeCode: '',
    password: ''
  };

  loading = false;
  errorMessage = '';

  constructor(
    private loginUseCase: LoginUseCase,
    private tokenService: TokenService,
    private router: Router
  ) {}

  login(): void {

    this.errorMessage = '';

    if (!this.employee.employeeCode.trim() || !this.employee.password) {
      this.errorMessage = 'Please enter Employee Code and Password';
      return;
    }

    this.loading = true;

    this.loginUseCase.execute(this.employee).subscribe({

      next: (response) => {

        if (!response.token || !response.expiration) {
          this.errorMessage = 'Invalid API response';
          this.loading = false;
          return;
        }

        this.tokenService.setToken(
          response.token,
          response.expiration
        );

        this.loading = false;

        this.router.navigate(['/dashboard']);

      },

      error: (error) => {

        this.loading = false;

        this.errorMessage =
          error.error?.message || 'Invalid Employee Code or Password';

      }

    });

  }

}
