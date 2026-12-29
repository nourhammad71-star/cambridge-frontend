import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { TrainingCenters } from './components/training-centers/training-centers';
import { Trainers } from './components/trainers/trainers';
import { NotFound } from './components/not-found/not-found';

import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { ManageCenters } from './components/manage-center/manage-center';
import { ManageTrainers } from './components/manage-trainers/manage-trainers';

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

  // Not Found Route

  {
    path: '**',
    component: NotFound
  }

];
