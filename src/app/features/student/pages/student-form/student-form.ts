import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { StudentFormModel }
from '../../models/student-form.model';

import { CreateStudentInputDto }
from '../../../../core/application/dto/student/create-student-input.dto';

import { UpdateStudentInputDto }
from '../../../../core/application/dto/student/update-student-input.dto';

import { CreateStudentUseCase }
from '../../../../core/application/use-cases/student/create-student.usecase';

import { UpdateStudentUseCase }
from '../../../../core/application/use-cases/student/update-student.usecase';

import { GetStudentByIdUseCase }
from '../../../../core/application/use-cases/student/get-student-by-id.usecase';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly createStudent = inject(CreateStudentUseCase);
  private readonly updateStudent = inject(UpdateStudentUseCase);
  private readonly getStudentById = inject(GetStudentByIdUseCase);

  studentId: number | null = null;

  isEditMode = signal(false);
  loading = signal(false);
  error = signal('');
  success = signal('');

  studentForm = this.fb.nonNullable.group({

    studentName: ['', [
      Validators.required,
      Validators.minLength(2)
    ]],

    mobileNumber: ['', [
      Validators.required,
      Validators.pattern(/^[0-9+\s()-]{10,20}$/)
    ]],

    city: ['', Validators.required],

    emailAddress: ['', [
      Validators.required,
      Validators.email
    ]]

  });

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      const parsedId = Number(id);

      if (!Number.isInteger(parsedId) || parsedId <= 0) {
        this.error.set('Invalid student ID.');
        return;
      }

      this.studentId = parsedId;
      this.isEditMode.set(true);

      this.loadStudent(parsedId);

    }

  }

  loadStudent(id: number): void {

    this.loading.set(true);
    this.error.set('');

    this.getStudentById.execute(id).subscribe({

      next: student => {

        this.studentForm.patchValue({

          studentName: student.studentName ?? '',
          mobileNumber: student.mobileNumber ?? '',
          city: student.city ?? '',
          emailAddress: student.emailAddress ?? ''

        });

        this.loading.set(false);

      },

      error: err => {

        console.error(err);

        this.error.set('Unable to load student details.');

        this.loading.set(false);

      }

    });

  }

  onSubmit(): void {

    if (this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();

      return;

    }

    const formValue: StudentFormModel =
      this.studentForm.getRawValue();

    this.loading.set(true);
    this.error.set('');
    this.success.set('');

    const studentData: CreateStudentInputDto = {

      studentName: formValue.studentName,
      mobileNumber: formValue.mobileNumber,
      city: formValue.city || null,
      emailAddress: formValue.emailAddress || null

    };

    if (this.isEditMode()) {

      if (this.studentId === null) {
        this.error.set('Invalid student ID.');
        this.loading.set(false);
        return;
      }

      const updateData: UpdateStudentInputDto = studentData;

      this.updateStudent.execute(
        this.studentId,
        updateData
      ).subscribe({

        next: () => {

          this.loading.set(false);

          this.router.navigate(['/students']);

        },

        error: err => {

          console.error(err);

          this.error.set('Unable to update student.');

          this.loading.set(false);

        }

      });

    } else {

      this.createStudent.execute(studentData).subscribe({

        next: () => {

          this.loading.set(false);

          this.router.navigate(['/students']);

        },

        error: err => {

          console.error(err);

          this.error.set('Unable to create student.');

          this.loading.set(false);

        }

      });

    }

  }

  cancel(): void {

    this.router.navigate(['/students']);

  }

}
