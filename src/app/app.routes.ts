import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { TrainingCenters } from './components/training-centers/training-centers';
import { Trainers } from './components/trainers/trainers';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'training-centers',
    component: TrainingCenters
  },

  {
    path: 'trainers',
    component: Trainers
  },

  {
    path: '**',
    component: NotFound
  }

];
