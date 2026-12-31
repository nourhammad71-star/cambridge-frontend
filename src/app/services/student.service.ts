import {
  Injectable,
  signal,
  inject
} from '@angular/core';

import { Student } from '../models/student.model';

import { students } from '../data/students.data';

import { TrainingCenterService } from './training-center.service';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private centerService = inject(TrainingCenterService);

  private studentsState = signal<Student[]>(
    students.map(student => ({ ...student }))
  );

  private nextId = Math.max(
    0,
    ...students.map(student => student.id)
  ) + 1;

  // Get All Students

  getAllStudents(): readonly Student[] {

    return this.studentsState();

  }

  // Get Students By Center

  getStudentsByCenter(centerId: number): Student[] {

    return this.studentsState().filter(
      student => student.trainingCenterId === centerId
    );

  }

  // Find Student By ID

  getStudentById(id: number): Student | undefined {

    return this.studentsState().find(
      student => student.id === id
    );

  }

  // Add Student

  addStudent(
    centerId: number,
    data: Omit<Student, 'id' | 'trainingCenterId'>
  ): Student | null {

    if (!this.centerService.getCenterById(centerId)) {

      return null;

    }

    const newStudent: Student = {

      ...data,

      id: this.nextId++,

      trainingCenterId: centerId

    };

    this.studentsState.update(students => [

      ...students,

      newStudent

    ]);

    return newStudent;

  }

  // Update Student

  updateStudent(
    centerId: number,
    id: number,
    data: Omit<Student, 'id' | 'trainingCenterId'>
  ): boolean {

    const student = this.getStudentById(id);

    if (
      !student ||
      student.trainingCenterId !== centerId ||
      !this.centerService.getCenterById(centerId)
    ) {

      return false;

    }

    this.studentsState.update(students =>

      students.map(student =>

        student.id === id

          ? {
              ...student,
              ...data,
              id,
              trainingCenterId: centerId
            }

          : student

      )

    );

    return true;

  }

  // Remove Student

  removeStudent(
    centerId: number,
    id: number
  ): boolean {

    const student = this.getStudentById(id);

    if (
      !student ||
      student.trainingCenterId !== centerId
    ) {

      return false;

    }

    this.studentsState.update(students =>

      students.filter(student => student.id !== id)

    );

    return true;

  }

}
