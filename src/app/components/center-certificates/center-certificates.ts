import { Component, inject, computed, effect } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { CenterNav } from '../center-nav/center-nav';

import { CenterContextService } from '../../services/center-context.service';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';
import { CertificateService } from '../../services/certificate.service';
import { CertificateRequestService } from '../../services/certificate-request.service';

@Component({
  selector: 'app-center-certificates',
  standalone: true,
  imports: [CenterNav, ReactiveFormsModule],
  templateUrl: './center-certificates.html',
  styleUrl: './center-certificates.css'
})
export class CenterCertificates {

  context = inject(CenterContextService);

  private courseService = inject(CourseService);

  private studentService = inject(StudentService);

  private certificateService = inject(CertificateService);

  private requestService = inject(CertificateRequestService);

  successMessage = '';

  errorMessage = '';

  requestForm = new FormGroup({

    courseId: new FormControl<number | null>(
      null,
      Validators.required
    ),

    studentIds: new FormControl<number[]>(
      [],
      {
        nonNullable: true,
        validators: [Validators.required]
      }
    )

  });

  courses = computed(() => {

    const centerId = this.context.selectedCenterId();

    return centerId === null
      ? []
      : this.courseService.getCoursesByCenter(centerId);

  });

  students = computed(() => {

    const centerId = this.context.selectedCenterId();

    return centerId === null
      ? []
      : this.studentService.getStudentsByCenter(centerId);

  });

  requests = computed(() => {

    const centerId = this.context.selectedCenterId();

    return centerId === null
      ? []
      : this.requestService.getRequestsByCenter(centerId);

  });

  certificates = computed(() => {

    const centerId = this.context.selectedCenterId();

    return centerId === null
      ? []
      : this.certificateService.getCertificatesByCenter(centerId);

  });

  constructor() {

    effect(() => {

      this.context.selectedCenterId();

      this.requestForm.reset();

      this.successMessage = '';

      this.errorMessage = '';

    });

  }

  submitRequest(): void {

    this.successMessage = '';

    this.errorMessage = '';

    const centerId = this.context.selectedCenterId();

    if (centerId === null) {

      this.errorMessage = 'Please select a training center.';

      return;
    }

    if (this.requestForm.invalid) {

      this.requestForm.markAllAsTouched();

      this.errorMessage = 'Please select a course and at least one student.';

      return;
    }

    const { courseId, studentIds } =
      this.requestForm.getRawValue();

    if (courseId === null) {
      return;
    }

    const request = this.requestService.submitRequest(
      centerId,
      courseId,
      studentIds
    );

    if (!request) {

      this.errorMessage = 'Invalid course or student selection.';

      return;
    }

    this.successMessage =
      `Request submitted successfully. ${request.studentIds.length} certificates created.`;

    this.requestForm.reset();

  }

  getCourseName(id: number): string {

    return this.courseService.getCourseById(id)?.title
      ?? 'Unknown Course';

  }

  getStudentName(id: number): string {

    return this.studentService.getStudentById(id)?.fullName
      ?? 'Unknown Student';

  }
    confirmCollection(certificateId: number): void {

    this.successMessage = '';
    this.errorMessage = '';

    const centerId = this.context.selectedCenterId();

    if (centerId === null) {

      this.errorMessage = 'Please select a training center.';

      return;
    }

    const confirmed = window.confirm(
      'Are you sure you want to confirm certificate collection?'
    );

    if (!confirmed) {
      return;
    }

    const updated = this.certificateService.advanceCertificate(
      certificateId,
      'TrainingCenter',
      centerId
    );

    if (updated) {

      this.successMessage =
        'Certificate collection confirmed successfully.';

    } else {

      this.errorMessage =
        'Certificate collection is not allowed at this stage.';

    }

  }

}
