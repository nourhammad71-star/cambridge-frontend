import { Component, inject, effect } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { CenterNav } from '../center-nav/center-nav';

import { Student } from '../../models/student.model';

import { StudentService } from '../../services/student.service';

import { CenterContextService } from '../../services/center-context.service';

@Component({
  selector: 'app-manage-students',
  standalone: true,
  imports: [CenterNav, ReactiveFormsModule],
  templateUrl: './manage-students.html',
  styleUrl: './manage-students.css'
})
export class ManageStudents {

  private studentService = inject(StudentService);

  private context = inject(CenterContextService);

  selectedCenter = this.context.selectedCenter;

  selectedCenterId = this.context.selectedCenterId;

  searchText = '';

  showForm = false;

  editingId: number | null = null;

  formCenterId: number | null = null;

  message = '';

  formError = '';

  // Reactive Form

  studentForm = new FormGroup({

    fullName: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    }),

    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email
      ]
    }),

    phone: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    })

  });

  constructor() {

    effect(() => {

      this.selectedCenterId();

      this.closeForm();

      this.searchText = '';

      this.message = '';

    });

  }

  // Get and Search Students

  get filteredStudents(): Student[] {

    const centerId = this.selectedCenterId();

    if (centerId === null) {
      return [];
    }

    return this.studentService
      .getStudentsByCenter(centerId)
      .filter(student =>

        student.fullName.toLowerCase().includes(
          this.searchText.trim().toLowerCase()
        )

      );

  }

  // Open Add Form

  startAdd(): void {

    const centerId = this.selectedCenterId();

    if (centerId === null) {
      return;
    }

    this.editingId = null;

    this.formCenterId = centerId;

    this.studentForm.reset();

    this.message = '';

    this.formError = '';

    this.showForm = true;

  }

  // Open Edit Form

  editStudent(student: Student): void {

    const centerId = this.selectedCenterId();

    if (
      centerId === null ||
      student.trainingCenterId !== centerId
    ) {
      return;
    }

    this.editingId = student.id;

    this.formCenterId = centerId;

    this.studentForm.setValue({

      fullName: student.fullName,

      email: student.email,

      phone: student.phone

    });

    this.studentForm.markAsUntouched();

    this.message = '';

    this.formError = '';

    this.showForm = true;

  }

  // Save Student

  saveStudent(): void {

    this.formError = '';

    const centerId = this.selectedCenterId();

    if (
      centerId === null ||
      centerId !== this.formCenterId
    ) {

      this.closeForm();

      this.message = 'Training center selection has changed.';

      return;

    }

    if (this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();

      return;

    }

    const value = this.studentForm.getRawValue();

    const data = {

      fullName: value.fullName.trim(),

      email: value.email.trim(),

      phone: value.phone.trim()

    };

    if (this.editingId === null) {

      const added = this.studentService.addStudent(
        centerId,
        data
      );

      if (!added) {

        this.formError = 'Unable to add student.';

        return;

      }

      this.message = 'Student added successfully.';

    } else {

      const updated = this.studentService.updateStudent(
        centerId,
        this.editingId,
        data
      );

      if (!updated) {

        this.formError = 'Unable to update student.';

        return;

      }

      this.message = 'Student updated successfully.';

    }

    this.closeForm();

  }

  // Remove Student

  removeStudent(student: Student): void {

    const centerId = this.selectedCenterId();

    if (
      centerId === null ||
      student.trainingCenterId !== centerId
    ) {

      return;

    }

    const confirmed = window.confirm(
      `Remove student ${student.fullName}?`
    );

    if (confirmed) {

      const removed = this.studentService.removeStudent(
        centerId,
        student.id
      );

      if (removed) {

        if (this.editingId === student.id) {
          this.closeForm();
        }

        this.message = 'Student removed successfully.';

      }

    }

  }

  // Close Form

  closeForm(): void {

    this.showForm = false;

    this.editingId = null;

    this.formCenterId = null;

    this.formError = '';

    this.studentForm.reset();

  }

}
