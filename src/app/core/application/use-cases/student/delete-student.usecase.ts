
import { Injectable, inject } from '@angular/core';
import { StudentRepositoryImpl } from '../../../infrastructure/repositories/student.repository.impl';

@Injectable({ providedIn: 'root' })
export class DeleteStudentUseCase {
  private readonly repository = inject(StudentRepositoryImpl);

  execute(id: number) {
    return this.repository.delete(id);
  }
}
