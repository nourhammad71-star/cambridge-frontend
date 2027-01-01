import { Injectable, signal } from '@angular/core';

import { PointsConfig } from '../models/points-config.model';

@Injectable({
  providedIn: 'root'
})
export class PointsService {

  private config = signal<PointsConfig>({

    certificateWeight: 1,

    hourWeight: 1

  });

  readonly configuration = this.config.asReadonly();

  updateConfig(
    certificateWeight: number,
    hourWeight: number
  ): boolean {

    if (
      !Number.isFinite(certificateWeight) ||
      !Number.isFinite(hourWeight) ||
      certificateWeight < 0 ||
      hourWeight < 0
    ) {

      return false;

    }

    this.config.set({

      certificateWeight: certificateWeight,

      hourWeight: hourWeight

    });

    return true;

  }

  calculatePoints(
    certificateCount: number,
    trainingHours: number
  ): number {

    const config = this.configuration();

    return (
      certificateCount * config.certificateWeight
    ) + (
      trainingHours * config.hourWeight
    );

  }

}
