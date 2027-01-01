import { Component, inject, computed } from '@angular/core';

import { TrainerNav } from '../trainer-nav/trainer-nav';
import { TrainerContextService } from '../../services/trainer-context.service';
import { CertificateService } from '../../services/certificate.service';

@Component({
  selector: 'app-my-students',
  standalone: true,
  imports: [TrainerNav],
  templateUrl: './my-students.html',
  styleUrl: './my-students.css'
})
export class MyStudents {

  context = inject(TrainerContextService);

  private certificateService = inject(CertificateService);

  students = computed(() => {

    const trainerId = this.context.selectedTrainerId();

    if (trainerId === null) {
      return [];
    }

    return this.certificateService
      .getStudentsByTrainer(trainerId);

  });

}
