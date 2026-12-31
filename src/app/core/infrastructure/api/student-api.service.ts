
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentResponseDto } from '../dto/student/student-response.dto';
import { CreateStudentRequestDto } from '../dto/student/create-student-request.dto';
import { UpdateStudentRequestDto } from '../dto/student/update-student-request.dto';

@Injectable({
  providedIn: 'root'
})
export class StudentApiService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl =
    'https://dummyapis.ciitstudent.com/api/student';

  getAll(): Observable<StudentResponseDto[]> {
    return this.http.get<StudentResponseDto[]>(this.baseUrl);
  }

  getById(id: number): Observable<StudentResponseDto> {
    return this.http.get<StudentResponseDto>(`${this.baseUrl}/${id}`);
  }

  create(data: CreateStudentRequestDto): Observable<StudentResponseDto> {
    return this.http.post<StudentResponseDto>(this.baseUrl, data);
  }

  update(
    id: number,
    data: UpdateStudentRequestDto
  ): Observable<StudentResponseDto> {
    return this.http.put<StudentResponseDto>(
      `${this.baseUrl}/${id}`,
      data
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
