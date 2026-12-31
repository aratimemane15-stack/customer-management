
import { Student } from '../../domain/entities/student.entity';

import { StudentResponseDto }
from '../dto/student/student-response.dto';

import { StudentViewModel }
from '../../../features/student/models/student-view.model';

export class StudentMapper {

  static toDomain(dto: StudentResponseDto): Student {
    return {
      studentId: dto.studentId,
      studentName: dto.studentName ?? '',
      mobileNumber: dto.mobileNumber ?? '',
      city: dto.city ?? null,
      emailAddress: dto.emailAddress ?? null
    };
  }

  static toViewModel(student: Student): StudentViewModel {
    return {
      studentId: student.studentId,
      studentName: student.studentName ?? '',
      mobileNumber: student.mobileNumber ?? '',
      city: student.city ?? '',
      emailAddress: student.emailAddress ?? ''
    };
  }
}
