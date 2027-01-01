import { Injectable, inject } from '@angular/core';

import { UpdateStudentInputDto }
from '../../dto/student/update-student-input.dto';

import { StudentRepository }
from '../../../domain/repositories/student.repository';

@Injectable({ providedIn: 'root' })
export class UpdateStudentUseCase {

  private readonly repository = inject(StudentRepository);

  execute(id: number, data: UpdateStudentInputDto) {
    return this.repository.update(id, data);
  }

}