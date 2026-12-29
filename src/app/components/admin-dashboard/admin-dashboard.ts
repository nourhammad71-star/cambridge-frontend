import {
  Component,
  inject,
  computed
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { AdminNav } from '../admin-nav/admin-nav';

import { TrainingCenterService } from '../../services/training-center.service';
import { TrainerService } from '../../services/trainer.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, AdminNav],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  private centerService = inject(TrainingCenterService);

  private trainerService = inject(TrainerService);

  // Training Centers Statistics

  totalCenters = computed(() =>
    this.centerService.getAllCenters().length
  );

  activeCenters = computed(() =>
    this.centerService.getAllCenters().filter(
      center => center.accreditationStatus === 'Active'
    ).length
  );

  inactiveCenters = computed(() =>
    this.centerService.getAllCenters().filter(
      center => center.accreditationStatus === 'Inactive'
    ).length
  );

  // Trainers Statistics

  totalTrainers = computed(() =>
    this.trainerService.getAllTrainers().length
  );

  activeTrainers = computed(() =>
    this.trainerService.getAllTrainers().filter(
      trainer => trainer.accreditationStatus === 'Active'
    ).length
  );

  inactiveTrainers = computed(() =>
    this.trainerService.getAllTrainers().filter(
      trainer => trainer.accreditationStatus === 'Inactive'
    ).length
  );

}
