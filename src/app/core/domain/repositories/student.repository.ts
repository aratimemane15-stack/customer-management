import { Observable } from 'rxjs';
import { Student } from '../entities/student.entity';

export type StudentInput = Omit<Student, 'studentId'>;

export abstract class StudentRepository {

  abstract getAll(): Observable<Student[]>;

  abstract getById(id: number): Observable<Student>;

  abstract create(student: StudentInput): Observable<Student>;

  abstract update(
    id: number,
    student: StudentInput
  ): Observable<Student>;

  abstract delete(id: number): Observable<void>;

}