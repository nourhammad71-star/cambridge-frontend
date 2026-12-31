import {
  Injectable,
  signal,
  computed,
  inject
} from '@angular/core';

import { TrainingCenterService } from './training-center.service';

@Injectable({
  providedIn: 'root'
})
export class CenterContextService {

  private centerService = inject(TrainingCenterService);

  private selectedId = signal<number | null>(null);

  readonly selectedCenterId = this.selectedId.asReadonly();

  readonly selectedCenter = computed(() => {

    const id = this.selectedCenterId();

    return id === null
      ? undefined
      : this.centerService.getCenterById(id);

  });

  // Select an existing training center

  selectCenter(id: number | null): boolean {

    if (id === null) {

      this.selectedId.set(null);

      return true;

    }

    if (!this.centerService.getCenterById(id)) {

      return false;

    }

    this.selectedId.set(id);

    return true;

  }

  // Clear selection

  clearSelection(): void {

    this.selectedId.set(null);

  }

}
