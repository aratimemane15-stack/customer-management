
import { Injectable, inject } from '@angular/core';
import { StudentInput } from '../../../domain/repositories/student.repository';
import { StudentRepositoryImpl } from '../../../infrastructure/repositories/student.repository.impl';

@Injectable({ providedIn: 'root' })
export class UpdateStudentUseCase {
  private readonly repository = inject(StudentRepositoryImpl);

  execute(id: number, data: StudentInput) {
    return this.repository.update(id, data);
  }
}
