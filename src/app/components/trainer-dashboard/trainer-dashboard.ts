import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TrainerNav } from '../trainer-nav/trainer-nav';
import { TrainerContextService } from '../../services/trainer-context.service';
import { TrainingCenterService } from '../../services/training-center.service';
import { CourseService } from '../../services/course.service';
import { CertificateService } from '../../services/certificate.service';

@Component({
  selector: 'app-trainer-dashboard',
  standalone: true,
  imports: [TrainerNav, RouterLink],
  templateUrl: './trainer-dashboard.html',
  styleUrl: './trainer-dashboard.css'
})
export class TrainerDashboard {

  context = inject(TrainerContextService);

  private centerService = inject(TrainingCenterService);

  private courseService = inject(CourseService);

  private certificateService = inject(CertificateService);

  selectedTrainer = this.context.selectedTrainer;

  centerName = computed(() => {

    const trainer = this.selectedTrainer();

    if (!trainer) {
      return '';
    }

    return this.centerService
      .getCenterById(trainer.trainingCenterId)?.name
      ?? 'Unknown Center';

  });

  totalCourses = computed(() => {

    const trainer = this.selectedTrainer();

    if (!trainer) {
      return 0;
    }

    return this.courseService.getAllCourses().filter(
      course => course.trainerId === trainer.id
    ).length;

  });

  totalStudents = computed(() => {

    const trainer = this.selectedTrainer();

    if (!trainer) {
      return 0;
    }

    return this.certificateService
      .getStudentsByTrainer(trainer.id).length;

  });

  totalCertificates = computed(() => {

    const trainer = this.selectedTrainer();

    if (!trainer) {
      return 0;
    }

    return this.certificateService
      .getCertificatesByTrainer(trainer.id).length;

  });

}
