import { Injectable, inject } from '@angular/core';

import { CertificateRequestService } from './certificate-request.service';
import { CourseService } from './course.service';
import { StudentService } from './student.service';

@Injectable({
  providedIn: 'root'
})
export class CertificateService {

  private requestService = inject(CertificateRequestService);

  private courseService = inject(CourseService);

  private studentService = inject(StudentService);

  getAllCertificates() {

    return this.requestService.getAllCertificates();

  }

  getCertificateById(id: number) {

    return this.getAllCertificates().find(
      certificate => certificate.id === id
    );

  }

  getCertificatesByCenter(centerId: number) {

    return this.getAllCertificates().filter(
      certificate => certificate.trainingCenterId === centerId
    );

  }

  getCertificatesByCourse(courseId: number) {

    return this.getAllCertificates().filter(
      certificate => certificate.courseId === courseId
    );

  }

  getCertificatesByStudent(studentId: number) {

    return this.getAllCertificates().filter(
      certificate => certificate.studentId === studentId
    );

  }

  getCertificatesByRequest(requestId: number) {

    return this.getAllCertificates().filter(
      certificate => certificate.requestId === requestId
    );

  }

  getCertificatesByTrainer(trainerId: number) {

    const courseIds = this.courseService.getAllCourses()
      .filter(course => course.trainerId === trainerId)
      .map(course => course.id);

    return this.getAllCertificates().filter(
      certificate => courseIds.includes(certificate.courseId)
    );

  }

  getStudentsByTrainer(trainerId: number) {

    const certificates = this.getCertificatesByTrainer(trainerId);

    const studentIds = new Set(
      certificates.map(certificate => certificate.studentId)
    );

    return this.studentService.getAllStudents().filter(
      student => studentIds.has(student.id)
    );

  }
    getNextStatus(
    certificateId: number,
    actorType: 'Admin' | 'TrainingCenter',
    centerId?: number
  ): string | null {

    return this.requestService.getNextStatus(
      certificateId,
      actorType,
      centerId
    );

  }

  advanceCertificate(
    certificateId: number,
    actorType: 'Admin' | 'TrainingCenter',
    centerId?: number
  ): boolean {

    return this.requestService.advanceCertificate(
      certificateId,
      actorType,
      centerId
    );

  }

}
