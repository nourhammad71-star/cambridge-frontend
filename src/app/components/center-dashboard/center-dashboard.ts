import {
  Component,
  inject,
  computed
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { CenterNav } from '../center-nav/center-nav';

import { CenterContextService } from '../../services/center-context.service';

import { TrainerService } from '../../services/trainer.service';

import { StudentService } from '../../services/student.service';

import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-center-dashboard',
  standalone: true,
  imports: [RouterLink, CenterNav],
  templateUrl: './center-dashboard.html',
  styleUrl: './center-dashboard.css'
})
export class CenterDashboard {

  private context = inject(CenterContextService);

  private trainerService = inject(TrainerService);

  private studentService = inject(StudentService);

  private courseService = inject(CourseService);

  selectedCenter = this.context.selectedCenter;

  // Total Students

  totalStudents = computed(() => {

    const centerId = this.context.selectedCenterId();

    return centerId === null
      ? 0
      : this.studentService.getStudentsByCenter(centerId).length;

  });

  // Total Courses

  totalCourses = computed(() => {

    const centerId = this.context.selectedCenterId();

    return centerId === null
      ? 0
      : this.courseService.getCoursesByCenter(centerId).length;

  });

  // Total Trainers

  totalTrainers = computed(() => {

    const centerId = this.context.selectedCenterId();

    if (centerId === null) {

      return 0;

    }

    return this.trainerService.getAllTrainers().filter(
      trainer => trainer.trainingCenterId === centerId
    ).length;

  });

}
