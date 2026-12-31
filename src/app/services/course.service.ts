import {
  Injectable,
  signal,
  inject
} from '@angular/core';

import { Course } from '../models/course.model';

import { courses } from '../data/courses.data';

import { TrainingCenterService } from './training-center.service';

import { TrainerService } from './trainer.service';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private centerService = inject(TrainingCenterService);

  private trainerService = inject(TrainerService);

  private coursesState = signal<Course[]>(
    courses.map(course => ({ ...course }))
  );

  private nextId = Math.max(
    0,
    ...courses.map(course => course.id)
  ) + 1;

  // Get All Courses

  getAllCourses(): readonly Course[] {

    return this.coursesState();

  }

  // Get Courses By Center

  getCoursesByCenter(centerId: number): Course[] {

    return this.coursesState().filter(
      course => course.trainingCenterId === centerId
    );

  }

  // Find Course By ID

  getCourseById(id: number): Course | undefined {

    return this.coursesState().find(
      course => course.id === id
    );

  }

  // Get Trainers By Center

  getTrainersByCenter(centerId: number) {

    return this.trainerService.getAllTrainers().filter(
      trainer => trainer.trainingCenterId === centerId
    );

  }

  // Validate Date

  private isValidDate(value: string): boolean {

    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const date = new Date(value);

    return !isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value;

  }

  // Validate Course Data

  validateCourse(
    centerId: number,
    data: Omit<Course, 'id' | 'trainingCenterId'>
  ): string | null {

    const center = this.centerService.getCenterById(
      centerId
    );

    if (!center) {
      return 'Invalid training center.';
    }

    const trainer = this.trainerService.getTrainerById(
      data.trainerId
    );

    if (
      !trainer ||
      trainer.trainingCenterId !== centerId
    ) {

      return 'Trainer must belong to the selected center.';

    }

    if (
      !data.title.trim() ||
      !data.description.trim()
    ) {

      return 'Title and description are required.';

    }

    if (
      !Number.isFinite(data.trainingHours) ||
      data.trainingHours <= 0
    ) {

      return 'Training hours must be greater than zero.';

    }

    if (
      !this.isValidDate(data.startDate) ||
      !this.isValidDate(data.endDate)
    ) {

      return 'Valid start and end dates are required.';

    }

    if (data.endDate < data.startDate) {

      return 'End date cannot be earlier than start date.';

    }

    return null;

  }

  // Add Course

  addCourse(
    centerId: number,
    data: Omit<Course, 'id' | 'trainingCenterId'>
  ): Course | null {

    if (this.validateCourse(centerId, data)) {

      return null;

    }

    const newCourse: Course = {

      ...data,

      id: this.nextId++,

      trainingCenterId: centerId

    };

    this.coursesState.update(courses => [

      ...courses,

      newCourse

    ]);

    return newCourse;

  }

  // Update Course

  updateCourse(
    centerId: number,
    id: number,
    data: Omit<Course, 'id' | 'trainingCenterId'>
  ): boolean {

    const course = this.getCourseById(id);

    if (
      !course ||
      course.trainingCenterId !== centerId ||
      this.validateCourse(centerId, data)
    ) {

      return false;

    }

    this.coursesState.update(courses =>

      courses.map(course =>

        course.id === id

          ? {
              ...course,
              ...data,
              id,
              trainingCenterId: centerId
            }

          : course

      )

    );

    return true;

  }

  // Remove Course

  removeCourse(
    centerId: number,
    id: number
  ): boolean {

    const course = this.getCourseById(id);

    if (
      !course ||
      course.trainingCenterId !== centerId
    ) {

      return false;

    }

    this.coursesState.update(courses =>

      courses.filter(course => course.id !== id)

    );

    return true;

  }

}
