
import { Injectable, inject } from '@angular/core';
import { StudentInput } from '../../../domain/repositories/student.repository';
import { StudentRepositoryImpl } from '../../../infrastructure/repositories/student.repository.impl';

@Injectable({ providedIn: 'root' })
export class CreateStudentUseCase {
  private readonly repository = inject(StudentRepositoryImpl);

  execute(data: StudentInput) {
    return this.repository.create(data);
  }
}
