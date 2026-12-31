
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { StudentRepository, StudentInput }
  from '../../domain/repositories/student.repository';

import { Student } from '../../domain/entities/student.entity';
import { StudentApiService } from '../api/student-api.service';
import { StudentMapper } from '../mappers/student.mapper';

import { CreateStudentRequestDto }
  from '../dto/student/create-student-request.dto';

import { UpdateStudentRequestDto }
  from '../dto/student/update-student-request.dto';

@Injectable({
  providedIn: 'root'
})
export class StudentRepositoryImpl implements StudentRepository {

  private readonly api = inject(StudentApiService);

  getAll(): Observable<Student[]> {
    return this.api.getAll().pipe(
      map(items => items.map(item => StudentMapper.toDomain(item)))
    );
  }

  getById(id: number): Observable<Student> {
    return this.api.getById(id).pipe(
      map(item => StudentMapper.toDomain(item))
    );
  }

  create(student: StudentInput): Observable<Student> {
    const request: CreateStudentRequestDto = student;

    return this.api.create(request).pipe(
      map(item => StudentMapper.toDomain(item))
    );
  }

  update(id: number, student: StudentInput): Observable<Student> {
    const request: UpdateStudentRequestDto = student;

    return this.api.update(id, request).pipe(
      map(item => StudentMapper.toDomain(item))
    );
  }

  delete(id: number): Observable<void> {
    return this.api.delete(id);
  }
}
