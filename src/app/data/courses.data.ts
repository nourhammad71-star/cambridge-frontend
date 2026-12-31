import { Course } from '../models/course.model';

export const courses: Course[] = [

  {
    id: 1,
    title: 'Introduction to Software Engineering',
    description: 'Learn the fundamentals of software engineering.',
    trainingCenterId: 1,
    trainerId: 1,
    trainingHours: 40,
    startDate: '2026-10-01',
    endDate: '2026-10-20'
  },

  {
    id: 2,
    title: 'Java Programming',
    description: 'Learn Java programming fundamentals.',
    trainingCenterId: 1,
    trainerId: 1,
    trainingHours: 30,
    startDate: '2026-11-01',
    endDate: '2026-11-15'
  },

  {
    id: 3,
    title: 'Business Management',
    description: 'Learn basic business management skills.',
    trainingCenterId: 2,
    trainerId: 2,
    trainingHours: 25,
    startDate: '2026-10-05',
    endDate: '2026-10-25'
  },

  {
    id: 4,
    title: 'Project Management',
    description: 'Learn how to plan and manage projects.',
    trainingCenterId: 2,
    trainerId: 2,
    trainingHours: 35,
    startDate: '2026-11-10',
    endDate: '2026-11-30'
  },

  {
    id: 5,
    title: 'English Communication',
    description: 'Improve English communication skills.',
    trainingCenterId: 3,
    trainerId: 3,
    trainingHours: 20,
    startDate: '2026-12-01',
    endDate: '2026-12-15'
  },

  {
    id: 6,
    title: 'Web Development',
    description: 'Learn HTML, CSS and JavaScript.',
    trainingCenterId: 4,
    trainerId: 4,
    trainingHours: 50,
    startDate: '2026-12-01',
    endDate: '2026-12-30'
  }

];
