
import { Observable } from 'rxjs';
import { Student } from '../entities/student.entity';

export interface StudentRepository {
  getAll(): Observable<Student[]>;

  getById(id: number): Observable<Student>;

  create(student: StudentInput): Observable<Student>;

  update(id: number, student: StudentInput): Observable<Student>;

  delete(id: number): Observable<void>;
}

export type StudentInput = Omit<Student, 'studentId'>;
