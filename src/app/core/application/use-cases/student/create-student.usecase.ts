import { Injectable, inject } from '@angular/core';

import { CreateStudentInputDto }
from '../../dto/student/create-student-input.dto';

import { StudentRepository }
from '../../../domain/repositories/student.repository';

@Injectable({ providedIn: 'root' })
export class CreateStudentUseCase {

  private readonly repository = inject(StudentRepository);

  execute(data: CreateStudentInputDto) {
    return this.repository.create(data);
  }

}