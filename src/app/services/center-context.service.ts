import { Injectable, inject, computed } from '@angular/core';

import { AuthService } from './auth.service';
import { TrainingCenterService } from './training-center.service';

@Injectable({
  providedIn: 'root'
})
export class CenterContextService {

  private authService = inject(AuthService);

  private centerService = inject(TrainingCenterService);

  readonly selectedCenter = computed(() => {

    const user = this.authService.currentUser();

    if (
      !user ||
      user.role !== 'TrainingCenter' ||
      user.trainingCenterId === undefined
    ) {

      return null;

    }

    return this.centerService.getCenterById(
      user.trainingCenterId
    ) ?? null;

  });

  readonly selectedCenterId = computed(() => {

    return this.selectedCenter()?.id ?? null;

  });

  selectCenter(id: number | null): boolean {

    return id === this.selectedCenterId();

  }

}
