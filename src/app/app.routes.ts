import { roleGuard } from './guards/role.guard';
import { SignUp } from './components/sign-up/sign-up';
import { SignIn } from './components/sign-in/sign-in';
import { AdminPoints } from './components/admin-points/admin-points';
import { AdminCertificates } from './components/admin-certificates/admin-certificates';
import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { TrainingCenters } from './components/training-centers/training-centers';
import { Trainers } from './components/trainers/trainers';
import { NotFound } from './components/not-found/not-found';

import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { ManageCenters } from './components/manage-center/manage-center';
import { ManageTrainers } from './components/manage-trainers/manage-trainers';

import { CenterDashboard } from './components/center-dashboard/center-dashboard';
import { ManageStudents } from './components/manage-students/manage-students';
import { ManageCourses } from './components/manage-courses/manage-courses';
import { AssociatedTrainers } from './components/associated-trainers/associated-trainers';

import { TrainerDashboard } from './components/trainer-dashboard/trainer-dashboard';
import { MyCourses } from './components/my-courses/my-courses';
import { MyStudents } from './components/my-students/my-students';
import { MyCertificates } from './components/my-certificates/my-certificates';
import { CenterCertificates } from './components/center-certificates/center-certificates';


export const routes: Routes = [

  // Public Routes

  { path: '', component: Home, pathMatch: 'full' },

  { path: 'training-centers', component: TrainingCenters },

  { path: 'trainers', component: Trainers },

  { path: 'login', component: SignIn },

  { path: 'register', component: SignUp },

  // Admin Routes

  {
    path: 'admin',
    component: AdminDashboard,
    pathMatch: 'full',
    canActivate: [roleGuard('Admin')]
  },

  {
    path: 'admin/centers',
    component: ManageCenters,
    canActivate: [roleGuard('Admin')]
  },

  {
    path: 'admin/trainers',
    component: ManageTrainers,
    canActivate: [roleGuard('Admin')]
  },

  {
    path: 'admin/certificates',
    component: AdminCertificates,
    canActivate: [roleGuard('Admin')]
  },

  {
    path: 'admin/points',
    component: AdminPoints,
    canActivate: [roleGuard('Admin')]
  },

  // Training Center Routes

  {
    path: 'center',
    component: CenterDashboard,
    pathMatch: 'full',
    canActivate: [roleGuard('TrainingCenter')]
  },

  {
    path: 'center/students',
    component: ManageStudents,
    canActivate: [roleGuard('TrainingCenter')]
  },

  {
    path: 'center/courses',
    component: ManageCourses,
    canActivate: [roleGuard('TrainingCenter')]
  },

  {
    path: 'center/trainers',
    component: AssociatedTrainers,
    canActivate: [roleGuard('TrainingCenter')]
  },

  {
    path: 'center/certificates',
    component: CenterCertificates,
    canActivate: [roleGuard('TrainingCenter')]
  },

  // Trainer Routes

  {
    path: 'trainer',
    component: TrainerDashboard,
    pathMatch: 'full',
    canActivate: [roleGuard('Trainer')]
  },

  {
    path: 'trainer/courses',
    component: MyCourses,
    canActivate: [roleGuard('Trainer')]
  },

  {
    path: 'trainer/students',
    component: MyStudents,
    canActivate: [roleGuard('Trainer')]
  },

  {
    path: 'trainer/certificates',
    component: MyCertificates,
    canActivate: [roleGuard('Trainer')]
  },

  // Not Found

  { path: '**', component: NotFound }

];
