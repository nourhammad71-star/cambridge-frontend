import { Component, inject } from '@angular/core';

import { TrainingCenter } from '../../models/training-center.model';

import { TrainingCenterService } from '../../services/training-center.service';

@Component({
  selector: 'app-training-centers',
  standalone: true,
  imports: [],
  templateUrl: './training-centers.html',
  styleUrl: './training-centers.css'
})
export class TrainingCenters {

  private centerService = inject(TrainingCenterService);

  searchText: string = '';

  get filteredCenters(): TrainingCenter[] {

    return this.centerService.getPublicCenters().filter(
      center =>
        center.name.toLowerCase().includes(
          this.searchText.trim().toLowerCase()
        )
    );

  }

}
