
import { Observable } from 'rxjs';

import { Employee } from '../entities/employee.entity';
import { AuthResponse } from '../entities/auth-response.entity';

export abstract class AuthRepository {

  abstract login(
    employee: Employee
  ): Observable<AuthResponse>;

}
