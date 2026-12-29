import {
  Injectable,
  signal,
  computed,
  inject
} from '@angular/core';

import { Trainer } from '../models/trainer.model';
import { trainers } from '../data/trainers.data';
import { TrainingCenterService } from './training-center.service';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {

  private centerService = inject(TrainingCenterService);

  private trainersState = signal<Trainer[]>(
    trainers.map(trainer => ({ ...trainer }))
  );

  private activeTrainers = computed(() =>

    this.trainersState().filter(trainer => {

      const center = this.centerService.getCenterById(
        trainer.trainingCenterId
      );

      return trainer.accreditationStatus === 'Active' &&

        center?.accreditationStatus === 'Active';

    })

  );

  // Get all trainers

  getAllTrainers(): readonly Trainer[] {
    return this.trainersState();
  }

  // Get publicly accredited trainers

  getPublicTrainers(): readonly Trainer[] {
    return this.activeTrainers();
  }

  // Find trainer by ID

  getTrainerById(id: number): Trainer | undefined {

    return this.trainersState().find(
      trainer => trainer.id === id
    );

  }

  // Add trainer

  addTrainer(data: Omit<Trainer, 'id'>): Trainer | null {

    const center = this.centerService.getCenterById(
      data.trainingCenterId
    );

    if (!center) {
      return null;
    }

    const newId = Math.max(
      0,
      ...this.trainersState().map(trainer => trainer.id)
    ) + 1;

    const newTrainer: Trainer = {
      ...data,
      id: newId
    };

    this.trainersState.update(trainers => [
      ...trainers,
      newTrainer
    ]);

    return newTrainer;

  }

  // Update trainer

  updateTrainer(
    id: number,
    data: Omit<Trainer, 'id'>
  ): boolean {

    if (!this.getTrainerById(id)) {
      return false;
    }

    if (!this.centerService.getCenterById(data.trainingCenterId)) {
      return false;
    }

    this.trainersState.update(trainers =>
      trainers.map(trainer =>
        trainer.id === id
          ? { ...trainer, ...data, id }
          : trainer
      )
    );

    return true;

  }

  // Withdraw trainer accreditation

  withdrawAccreditation(id: number): boolean {

    if (!this.getTrainerById(id)) {
      return false;
    }

    this.trainersState.update(trainers =>
      trainers.map(trainer =>
        trainer.id === id
          ? {
              ...trainer,
              accreditationStatus: 'Inactive'
            }
          : trainer
      )
    );

    return true;

  }

}
