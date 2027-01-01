
import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { StudentViewModel }
from '../../models/student-view.model';

import { StudentMapper }
from '../../../../core/infrastructure/mappers/student.mapper';

import { GetStudentsUseCase }
from '../../../../core/application/use-cases/student/get-students.usecase';

import { DeleteStudentUseCase }
from '../../../../core/application/use-cases/student/delete-student.usecase';

import { StudentFormComponent }
from '../student-form/student-form';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    StudentFormComponent
  ],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent implements OnInit {

  private readonly getStudents = inject(GetStudentsUseCase);
  private readonly deleteStudent = inject(DeleteStudentUseCase);

  students = signal<StudentViewModel[]>([]);

  loading = signal(false);
  deleting = signal(false);

  error = signal('');
  searchText = signal('');

  currentPage = signal(1);

  readonly pageSize = 10;

  // MODAL

  showStudentModal = signal(false);
  selectedStudentId = signal<number | null>(null);

  // SEARCH AND FILTER

  filteredStudents = computed(() => {

    const search = this.searchText()
      .toLowerCase()
      .trim();

    if (!search) {
      return this.students();
    }

    return this.students().filter(student =>

      (student.studentName ?? '')
        .toLowerCase().includes(search) ||

      (student.city ?? '')
        .toLowerCase().includes(search) ||

      (student.emailAddress ?? '')
        .toLowerCase().includes(search) ||

      (student.mobileNumber ?? '')
        .toLowerCase().includes(search) ||

      String(student.studentId).includes(search)

    );

  });

  // TOTAL PAGES

  totalPages = computed(() =>

    Math.max(
      1,
      Math.ceil(
        this.filteredStudents().length / this.pageSize
      )
    )

  );

  // PAGINATION

  paginatedStudents = computed(() => {

    const start =
      (this.currentPage() - 1) * this.pageSize;

    return this.filteredStudents().slice(
      start,
      start + this.pageSize
    );

  });

  // DISPLAYED RANGE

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

  // LOAD STUDENTS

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

  // SEARCH

  onSearch(event: Event): void {

    const value =
      (event.target as HTMLInputElement).value;

    this.searchText.set(value);
    this.currentPage.set(1);

  }

  // ADD STUDENT MODAL

  addStudent(): void {

    this.selectedStudentId.set(null);
    this.showStudentModal.set(true);

  }

  // EDIT STUDENT MODAL

  editStudent(id: number): void {

    this.selectedStudentId.set(id);
    this.showStudentModal.set(true);

  }

  // CLOSE MODAL

  closeStudentModal(): void {

    this.showStudentModal.set(false);
    this.selectedStudentId.set(null);

  }

  // STUDENT SAVED

  onStudentSaved(): void {

    this.closeStudentModal();
    this.loadStudents();

  }

  // DELETE STUDENT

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

  // PREVIOUS PAGE

  previousPage(): void {

    this.currentPage.update(page =>
      Math.max(1, page - 1)
    );

  }

  // NEXT PAGE

  nextPage(): void {

    this.currentPage.update(page =>
      Math.min(this.totalPages(), page + 1)
    );

  }

}
