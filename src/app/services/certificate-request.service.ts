import { Injectable, inject, signal } from '@angular/core';

import { CertificateRequest } from '../models/certificate-request.model';
import { Certificate } from '../models/certificate.model';
import { CertificateStatusHistory } from '../models/certificate-status-history.model';

import { TrainingCenterService } from './training-center.service';
import { CourseService } from './course.service';
import { StudentService } from './student.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CertificateRequestService {

  private centerService = inject(TrainingCenterService);
  private courseService = inject(CourseService);
  private studentService = inject(StudentService);
  private authService = inject(AuthService);

  private state = signal<{
    requests: CertificateRequest[];
    certificates: Certificate[];
    history: CertificateStatusHistory[];
  }>({
    requests: [],
    certificates: [],
    history: []
  });

  getAllRequests() {
    return this.state().requests;
  }

  getRequestsByCenter(centerId: number) {

    return this.getAllRequests().filter(
      request => request.trainingCenterId === centerId
    );

  }

  getRequestById(id: number) {

    return this.getAllRequests().find(
      request => request.id === id
    );

  }

  getAllCertificates() {

    return this.state().certificates;

  }

  submitRequest(
    centerId: number,
    courseId: number,
    studentIds: number[]
  ): CertificateRequest | null {

    // Validate authenticated user

    const user = this.authService.currentUser();

    if (
      !user ||
      user.role !== 'TrainingCenter' ||
      user.trainingCenterId !== centerId
    ) {
      return null;
    }

    // Validate training center

    const center = this.centerService.getCenterById(centerId);

    if (!center) {
      return null;
    }

    // Validate selected course

    const course = this.courseService.getCourseById(courseId);

    if (!course || course.trainingCenterId !== centerId) {
      return null;
    }

    // Require at least one student

    if (studentIds.length === 0) {
      return null;
    }

    // Reject duplicate students

    if (new Set(studentIds).size !== studentIds.length) {
      return null;
    }

    // Validate all students

    const validStudents = studentIds.every(id => {

      const student = this.studentService.getStudentById(id);

      return student &&
        student.trainingCenterId === centerId;

    });

    if (!validStudents) {
      return null;
    }

    const currentState = this.state();

    const requestId = Math.max(
      0,
      ...currentState.requests.map(request => request.id)
    ) + 1;

    const certificateId = Math.max(
      0,
      ...currentState.certificates.map(certificate => certificate.id)
    ) + 1;

    const currentDate = new Date().toISOString();

    const newRequest: CertificateRequest = {

      id: requestId,
      trainingCenterId: centerId,
      courseId: courseId,
      studentIds: [...studentIds],
      requestedAt: currentDate

    };

    const newCertificates: Certificate[] = studentIds.map(
      (studentId, index) => ({

        id: certificateId + index,
        requestId: requestId,
        trainingCenterId: centerId,
        courseId: courseId,
        studentId: studentId,
        status: 'Submitted',
        createdAt: currentDate

      })
    );

    this.state.update(state => ({

      ...state,

      requests: [...state.requests, newRequest],

      certificates: [
        ...state.certificates,
        ...newCertificates
      ]

    }));

    return newRequest;

  }

  getNextStatus(
    certificateId: number,
    actorType: 'Admin' | 'TrainingCenter',
    centerId?: number
  ): string | null {

    const user = this.authService.currentUser();

    if (!user || user.role !== actorType) {
      return null;
    }

    if (
      actorType === 'TrainingCenter' &&
      user.trainingCenterId !== centerId
    ) {
      return null;
    }

    const certificate = this.getAllCertificates().find(
      item => item.id === certificateId
    );

    if (!certificate) {
      return null;
    }

    if (actorType === 'Admin') {

      switch (certificate.status) {

        case 'Submitted':
          return 'Received';

        case 'Received':
          return 'Preparing';

        case 'Preparing':
          return 'Ready for Collection';

        case 'Collected':
          return 'Completed';

        default:
          return null;

      }

    }

    if (actorType === 'TrainingCenter') {

      if (
        certificate.trainingCenterId === centerId &&
        certificate.status === 'Ready for Collection'
      ) {

        return 'Collected';

      }

    }

    return null;

  }

  advanceCertificate(
    certificateId: number,
    actorType: 'Admin' | 'TrainingCenter',
    centerId?: number
  ): boolean {

    const nextStatus = this.getNextStatus(
      certificateId,
      actorType,
      centerId
    );

    if (nextStatus === null) {
      return false;
    }

    const certificate = this.getAllCertificates().find(
      item => item.id === certificateId
    );

    if (!certificate) {
      return false;
    }

    this.state.update(state => {

      const historyId = Math.max(
        0,
        ...state.history.map(item => item.id)
      ) + 1;

      const newHistory: CertificateStatusHistory = {

        id: historyId,

        certificateId: certificateId,

        actorType: actorType,

        previousStatus: certificate.status,

        newStatus: nextStatus,

        changedAt: new Date().toISOString()

      };

      return {

        ...state,

        certificates: state.certificates.map(item =>

          item.id === certificateId

            ? { ...item, status: nextStatus }

            : item

        ),

        history: [...state.history, newHistory]

      };

    });

    return true;

  }

  getAllHistory() {

    return this.state().history;

  }

  getHistoryByCertificate(certificateId: number) {

    return this.getAllHistory().filter(
      item => item.certificateId === certificateId
    );

  }

}
