import { Component } from '@angular/core';
import { TrainingCenter } from '../../models/training-center.model';
import { trainingCenters } from '../../data/training-centers.data';

@Component({
  selector: 'app-training-centers',
  standalone: true,
  imports: [],
  templateUrl: './training-centers.html',
  styleUrl: './training-centers.css'
})
export class TrainingCenters {

  centers: TrainingCenter[] = trainingCenters;

  searchText: string = '';

  get filteredCenters(): TrainingCenter[] {

    return this.centers.filter(center =>

      center.accreditationStatus === 'Active' &&

      center.name.toLowerCase().includes(
        this.searchText.trim().toLowerCase()
      )

    );

  }

}
