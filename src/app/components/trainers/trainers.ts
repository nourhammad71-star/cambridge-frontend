import { Component } from '@angular/core';
import { Trainer } from '../../models/trainer.model';
import { trainers } from '../../data/trainers.data';
import { trainingCenters } from '../../data/training-centers.data';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [],
  templateUrl: './trainers.html',
  styleUrl: './trainers.css'
})
export class Trainers {

  trainers: Trainer[] = trainers;

  searchText: string = '';

  getCenterName(trainingCenterId: number): string {

    const center = trainingCenters.find(
      center => center.id === trainingCenterId
    );

    return center ? center.name : 'Unknown Center';

  }

  get filteredTrainers(): Trainer[] {

    return this.trainers.filter(trainer => {

      const center = trainingCenters.find(
        center => center.id === trainer.trainingCenterId
      );

      return trainer.accreditationStatus === 'Active' &&

        center?.accreditationStatus === 'Active' &&

        trainer.name.toLowerCase().includes(
          this.searchText.trim().toLowerCase()
        );

    });

  }

}
