
import { Injectable, inject } from '@angular/core';
import { StudentRepositoryImpl } from '../../../infrastructure/repositories/student.repository.impl';

@Injectable({ providedIn: 'root' })
export class GetStudentsUseCase {
  private readonly repository = inject(StudentRepositoryImpl);

  execute() {
    return this.repository.getAll();
  }
}
