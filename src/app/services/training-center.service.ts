import { Injectable, signal, computed } from '@angular/core';
import { TrainingCenter } from '../models/training-center.model';
import { trainingCenters } from '../data/training-centers.data';

@Injectable({
  providedIn: 'root'
})
export class TrainingCenterService {

  private centersState = signal<TrainingCenter[]>(
    trainingCenters.map(center => ({ ...center }))
  );

  private activeCenters = computed(() =>
    this.centersState().filter(
      center => center.accreditationStatus === 'Active'
    )
  );

  // Get all training centers

  getAllCenters(): readonly TrainingCenter[] {
    return this.centersState();
  }

  // Get publicly accredited centers

  getPublicCenters(): readonly TrainingCenter[] {
    return this.activeCenters();
  }

  // Find center by ID

  getCenterById(id: number): TrainingCenter | undefined {

    return this.centersState().find(
      center => center.id === id
    );

  }

  // Add training center

  addCenter(data: Omit<TrainingCenter, 'id'>): TrainingCenter {

    const newId = Math.max(
      0,
      ...this.centersState().map(center => center.id)
    ) + 1;

    const newCenter: TrainingCenter = {
      ...data,
      id: newId
    };

    this.centersState.update(centers => [
      ...centers,
      newCenter
    ]);

    return newCenter;

  }

  // Update training center

  updateCenter(
    id: number,
    data: Omit<TrainingCenter, 'id'>
  ): boolean {

    if (!this.getCenterById(id)) {
      return false;
    }

    this.centersState.update(centers =>
      centers.map(center =>
        center.id === id
          ? { ...center, ...data, id }
          : center
      )
    );

    return true;

  }

  // Withdraw accreditation

  withdrawAccreditation(id: number): boolean {

    if (!this.getCenterById(id)) {
      return false;
    }

    this.centersState.update(centers =>
      centers.map(center =>
        center.id === id
          ? {
              ...center,
              accreditationStatus: 'Inactive'
            }
          : center
      )
    );

    return true;

  }

}
