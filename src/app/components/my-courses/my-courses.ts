import { Component, inject, computed } from '@angular/core';

import { TrainerNav } from '../trainer-nav/trainer-nav';
import { TrainerContextService } from '../../services/trainer-context.service';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [TrainerNav],
  templateUrl: './my-courses.html',
  styleUrl: './my-courses.css'
})
export class MyCourses {

  context = inject(TrainerContextService);

  private courseService = inject(CourseService);

  courses = computed(() => {

    const trainerId = this.context.selectedTrainerId();

    if (trainerId === null) {
      return [];
    }

    return this.courseService.getAllCourses().filter(
      course => course.trainerId === trainerId
    );

  });

}
