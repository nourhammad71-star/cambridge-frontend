import { Component, inject, computed } from '@angular/core';

import { TrainerNav } from '../trainer-nav/trainer-nav';
import { TrainerContextService } from '../../services/trainer-context.service';
import { CertificateService } from '../../services/certificate.service';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-my-certificates',
  standalone: true,
  imports: [TrainerNav],
  templateUrl: './my-certificates.html',
  styleUrl: './my-certificates.css'
})
export class MyCertificates {

  context = inject(TrainerContextService);

  private certificateService = inject(CertificateService);

  private courseService = inject(CourseService);

  private studentService = inject(StudentService);

  certificates = computed(() => {

    const trainerId = this.context.selectedTrainerId();

    if (trainerId === null) {
      return [];
    }

    return this.certificateService
      .getCertificatesByTrainer(trainerId);

  });

  getStudentName(id: number): string {

    return this.studentService.getStudentById(id)?.fullName
      ?? 'Unknown Student';

  }

  getCourseName(id: number): string {

    return this.courseService.getCourseById(id)?.title
      ?? 'Unknown Course';

  }

}
