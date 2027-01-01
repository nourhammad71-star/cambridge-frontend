import { Component, inject, signal, computed } from '@angular/core';

import { AdminNav } from '../admin-nav/admin-nav';

import { CertificateRequestService } from '../../services/certificate-request.service';
import { CertificateService } from '../../services/certificate.service';
import { TrainingCenterService } from '../../services/training-center.service';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-admin-certificates',
  standalone: true,
  imports: [AdminNav],
  templateUrl: './admin-certificates.html',
  styleUrl: './admin-certificates.css'
})
export class AdminCertificates {

  private requestService = inject(CertificateRequestService);

  private certificateService = inject(CertificateService);

  private centerService = inject(TrainingCenterService);

  private courseService = inject(CourseService);

  private studentService = inject(StudentService);

  selectedRequestId = signal<number | null>(null);

  successMessage = '';

  errorMessage = '';

  requests = computed(() => {

    return this.requestService.getAllRequests();

  });

  certificates = computed(() => {

    const requestId = this.selectedRequestId();

    if (requestId === null) {
      return [];
    }

    return this.certificateService
      .getCertificatesByRequest(requestId);

  });

  openRequest(id: number): void {
    this.selectedCertificateId.set(null);

    this.selectedRequestId.set(id);

    this.successMessage = '';

    this.errorMessage = '';

  }

  closeRequest(): void {
    this.selectedCertificateId.set(null);

    this.selectedRequestId.set(null);

    this.successMessage = '';

    this.errorMessage = '';

  }

  getCenterName(id: number): string {

    return this.centerService.getCenterById(id)?.name
      ?? 'Unknown Center';

  }

  getCourseName(id: number): string {

    return this.courseService.getCourseById(id)?.title
      ?? 'Unknown Course';

  }

  getStudentName(id: number): string {

    return this.studentService.getStudentById(id)?.fullName
      ?? 'Unknown Student';

  }

  getCertificateCount(requestId: number): number {

    return this.certificateService
      .getCertificatesByRequest(requestId).length;

  }

  getNextStatus(certificateId: number): string | null {

    return this.certificateService.getNextStatus(
      certificateId,
      'Admin'
    );

  }

  advanceStatus(certificateId: number): void {

    this.successMessage = '';

    this.errorMessage = '';

    const nextStatus = this.getNextStatus(certificateId);

    if (!nextStatus) {

      this.errorMessage = 'This status transition is not allowed.';

      return;
    }

    const confirmed = window.confirm(
      `Change certificate status to ${nextStatus}?`
    );

    if (!confirmed) {
      return;
    }

    const updated = this.certificateService.advanceCertificate(
      certificateId,
      'Admin'
    );

    if (updated) {

      this.successMessage =
        `Certificate #${certificateId} updated to ${nextStatus}.`;

    } else {

      this.errorMessage =
        'Unable to update certificate status.';

    }

  }
  selectedCertificateId = signal<number | null>(null);

history = computed(() => {

  const certificateId = this.selectedCertificateId();

  if (certificateId === null) {
    return [];
  }

  return this.requestService
    .getHistoryByCertificate(certificateId);

});

viewHistory(certificateId: number): void {

  this.selectedCertificateId.set(certificateId);

}

closeHistory(): void {

  this.selectedCertificateId.set(null);

}

}
