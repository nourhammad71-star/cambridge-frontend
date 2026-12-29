import { Component, inject } from '@angular/core';

import { Trainer } from '../../models/trainer.model';

import { TrainerService } from '../../services/trainer.service';

import { TrainingCenterService } from '../../services/training-center.service';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [],
  templateUrl: './trainers.html',
  styleUrl: './trainers.css'
})
export class Trainers {

  private trainerService = inject(TrainerService);

  private centerService = inject(TrainingCenterService);

  searchText: string = '';

  getCenterName(trainingCenterId: number): string {

    const center = this.centerService.getCenterById(
      trainingCenterId
    );

    return center ? center.name : 'Unknown Center';

  }

  get filteredTrainers(): Trainer[] {

    return this.trainerService.getPublicTrainers().filter(
      trainer =>
        trainer.name.toLowerCase().includes(
          this.searchText.trim().toLowerCase()
        )
    );

  }

}
