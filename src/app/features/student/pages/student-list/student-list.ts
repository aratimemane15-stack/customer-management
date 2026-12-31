
import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { StudentViewModel }
from '../../models/student-view.model';

import { StudentMapper }
from '../../../../core/infrastructure/mappers/student.mapper';

import { GetStudentsUseCase }
from '../../../../core/application/use-cases/student/get-students.usecase';

import { DeleteStudentUseCase }
from '../../../../core/application/use-cases/student/delete-student.usecase';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent implements OnInit {

  private readonly getStudents = inject(GetStudentsUseCase);
  private readonly deleteStudent = inject(DeleteStudentUseCase);
  private readonly router = inject(Router);

  students = signal<StudentViewModel[]>([]);

  loading = signal(false);
  deleting = signal(false);

  error = signal('');
  searchText = signal('');

  currentPage = signal(1);

  readonly pageSize = 10;

  // Search and Filter

  filteredStudents = computed(() => {

    const search = this.searchText()
      .toLowerCase()
      .trim();

    if (!search) {
      return this.students();
    }

    return this.students().filter(student =>

      (student.studentName ?? '')
        .toLowerCase()
        .includes(search) ||

      (student.city ?? '')
        .toLowerCase()
        .includes(search) ||

      (student.emailAddress ?? '')
        .toLowerCase()
        .includes(search) ||

      (student.mobileNumber ?? '')
        .toLowerCase()
        .includes(search) ||

      String(student.studentId).includes(search)

    );

  });

  // Total Pages

  totalPages = computed(() =>

    Math.max(
      1,
      Math.ceil(
        this.filteredStudents().length / this.pageSize
      )
    )

  );

  // Pagination

  paginatedStudents = computed(() => {

    const start =
      (this.currentPage() - 1) * this.pageSize;

    return this.filteredStudents().slice(
      start,
      start + this.pageSize
    );

  });

  // Displayed Range

  startRecord = computed(() => {

    if (this.filteredStudents().length === 0) {
      return 0;
    }

    return (this.currentPage() - 1) * this.pageSize + 1;

  });

  endRecord = computed(() =>

    Math.min(
      this.currentPage() * this.pageSize,
      this.filteredStudents().length
    )

  );

  ngOnInit(): void {

    this.loadStudents();

  }

  // Get All Students

  loadStudents(): void {

    this.loading.set(true);
    this.error.set('');

    this.getStudents.execute().subscribe({

      next: data => {

        const viewModels = data.map(student =>
          StudentMapper.toViewModel(student)
        );

        this.students.set(viewModels);

        this.currentPage.set(1);

        this.loading.set(false);

      },

      error: err => {

        console.error('Get Students Error:', err);

        this.error.set(
          'Unable to load students. Please try again.'
        );

        this.loading.set(false);

      }

    });

  }

  // Search

  onSearch(event: Event): void {

    const value =
      (event.target as HTMLInputElement).value;

    this.searchText.set(value);

    this.currentPage.set(1);

  }

  // Add Student

  addStudent(): void {

    this.router.navigate(['/students/add']);

  }

  // Edit Student

  editStudent(id: number): void {

    this.router.navigate(['/students/edit', id]);

  }

  // Delete Student

  delete(id: number): void {

    if (this.deleting()) {
      return;
    }

    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmed) {
      return;
    }

    this.deleting.set(true);
    this.error.set('');

    this.deleteStudent.execute(id).subscribe({

      next: () => {

        this.deleting.set(false);

        this.loadStudents();

      },

      error: err => {

        console.error('Delete Student Error:', err);

        this.error.set(
          'Unable to delete student. Please try again.'
        );

        this.deleting.set(false);

      }

    });

  }

  // Previous Page

  previousPage(): void {

    this.currentPage.update(page =>
      Math.max(1, page - 1)
    );

  }

  // Next Page

  nextPage(): void {

    this.currentPage.update(page =>
      Math.min(this.totalPages(), page + 1)
    );

  }

}
