import { Injectable, inject, computed } from '@angular/core';

import { AuthService } from './auth.service';
import { TrainerService } from './trainer.service';

@Injectable({
  providedIn: 'root'
})
export class TrainerContextService {

  private authService = inject(AuthService);

  private trainerService = inject(TrainerService);

  readonly selectedTrainer = computed(() => {

    const user = this.authService.currentUser();

    if (
      !user ||
      user.role !== 'Trainer' ||
      user.trainerId === undefined
    ) {

      return null;

    }

    return this.trainerService.getTrainerById(
      user.trainerId
    ) ?? null;

  });

  readonly selectedTrainerId = computed(() => {

    return this.selectedTrainer()?.id ?? null;

  });

  selectTrainer(id: number | null): boolean {

    return id === this.selectedTrainerId();

  }

}
