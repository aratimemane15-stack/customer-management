
import {
  Component,
  OnInit,
  OnChanges,
  SimpleChanges,
  inject,
  signal,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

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
export class StudentFormComponent implements OnInit, OnChanges {

  // INPUT AND OUTPUT

  @Input() studentId: number | null = null;

  @Output() saved = new EventEmitter<void>();

  @Output() cancelled = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);

  private readonly createStudent = inject(CreateStudentUseCase);
  private readonly updateStudent = inject(UpdateStudentUseCase);
  private readonly getStudentById = inject(GetStudentByIdUseCase);

  isEditMode = signal(false);
  loading = signal(false);
  error = signal('');
  success = signal('');

  // REACTIVE FORM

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
    this.initializeForm();
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (
      changes['studentId'] &&
      !changes['studentId'].firstChange
    ) {

      this.initializeForm();

    }

  }

  // INITIALIZE FORM

  initializeForm(): void {

    this.studentForm.reset({

      studentName: '',
      mobileNumber: '',
      city: '',
      emailAddress: ''

    });

    this.error.set('');
    this.success.set('');

    this.isEditMode.set(this.studentId !== null);

    if (this.studentId !== null) {
      this.loadStudent(this.studentId);
    }

  }

  // LOAD STUDENT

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

        console.error('Get Student Error:', err);

        this.error.set(
          'Unable to load student details.'
        );

        this.loading.set(false);

      }

    });

  }

  // SUBMIT FORM

  onSubmit(): void {

    if (this.loading()) {
      return;
    }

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

    // UPDATE STUDENT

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
          this.saved.emit();

        },

        error: err => {

          console.error('Update Student Error:', err);

          this.error.set('Unable to update student.');

          this.loading.set(false);

        }

      });

    } else {

      // CREATE STUDENT

      this.createStudent.execute(studentData).subscribe({

        next: () => {

          this.loading.set(false);
          this.saved.emit();

        },

        error: err => {

          console.error('Create Student Error:', err);

          this.error.set('Unable to create student.');

          this.loading.set(false);

        }

      });

    }

  }

  // CANCEL

  cancel(): void {

    if (this.loading()) {
      return;
    }

    this.cancelled.emit();

  }

}
