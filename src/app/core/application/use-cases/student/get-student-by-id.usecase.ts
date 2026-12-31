
import { Injectable, inject } from '@angular/core';
import { StudentRepositoryImpl } from '../../../infrastructure/repositories/student.repository.impl';

@Injectable({ providedIn: 'root' })
export class GetStudentByIdUseCase {
  private readonly repository = inject(StudentRepositoryImpl);

  execute(id: number) {
    return this.repository.getById(id);
  }
}
