import { Component, inject, computed } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { AdminNav } from '../admin-nav/admin-nav';
import { PointsService } from '../../services/points.service';

@Component({
  selector: 'app-admin-points',
  standalone: true,
  imports: [AdminNav, ReactiveFormsModule],
  templateUrl: './admin-points.html',
  styleUrl: './admin-points.css'
})
export class AdminPoints {

  private pointsService = inject(PointsService);

  configuration = this.pointsService.configuration;

  successMessage = '';

  errorMessage = '';

  pointsForm = new FormGroup({

    certificateWeight: new FormControl<number | null>(
      this.configuration().certificateWeight,
      [Validators.required, Validators.min(0)]
    ),

    hourWeight: new FormControl<number | null>(
      this.configuration().hourWeight,
      [Validators.required, Validators.min(0)]
    )

  });

  exampleCertificateCount = 5;

  exampleTrainingHours = 40;

  examplePoints = computed(() => {

    return this.pointsService.calculatePoints(
      this.exampleCertificateCount,
      this.exampleTrainingHours
    );

  });

  saveConfiguration(): void {

    this.successMessage = '';

    this.errorMessage = '';

    if (this.pointsForm.invalid) {

      this.pointsForm.markAllAsTouched();

      this.errorMessage =
        'Please enter valid nonnegative weights.';

      return;
    }

    const { certificateWeight, hourWeight } =
      this.pointsForm.getRawValue();

    if (
      certificateWeight === null ||
      hourWeight === null
    ) {
      return;
    }

    const updated = this.pointsService.updateConfig(
      certificateWeight,
      hourWeight
    );

    if (updated) {

      this.successMessage =
        'Points configuration updated successfully.';

    } else {

      this.errorMessage =
        'Invalid points configuration.';

    }

  }

}
