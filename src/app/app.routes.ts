import { Routes } from '@angular/router';

// Public Components

import { Home } from './components/home/home';
import { TrainingCenters } from './components/training-centers/training-centers';
import { Trainers } from './components/trainers/trainers';
import { NotFound } from './components/not-found/not-found';

// Admin Components

import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { ManageCenters } from './components/manage-center/manage-center';
import { ManageTrainers } from './components/manage-trainers/manage-trainers';

// Training Center Components

import { CenterDashboard } from './components/center-dashboard/center-dashboard';
import { ManageStudents } from './components/manage-students/manage-students';
import { ManageCourses } from './components/manage-courses/manage-courses';
import { AssociatedTrainers } from './components/associated-trainers/associated-trainers';

export const routes: Routes = [

  // Public Routes

  {
    path: '',
    component: Home,
    pathMatch: 'full'
  },

  {
    path: 'training-centers',
    component: TrainingCenters
  },

  {
    path: 'trainers',
    component: Trainers
  },

  // Admin Routes

  {
    path: 'admin',
    component: AdminDashboard,
    pathMatch: 'full'
  },

  {
    path: 'admin/centers',
    component: ManageCenters
  },

  {
    path: 'admin/trainers',
    component: ManageTrainers
  },

  // Training Center Routes

  {
    path: 'center',
    component: CenterDashboard,
    pathMatch: 'full'
  },

  {
    path: 'center/students',
    component: ManageStudents
  },

  {
    path: 'center/courses',
    component: ManageCourses
  },

  {
    path: 'center/trainers',
    component: AssociatedTrainers
  },

  // Not Found Route

  {
    path: '**',
    component: NotFound
  }

];
