import { Component, inject } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { AdminNav } from '../admin-nav/admin-nav';
import { TrainingCenter } from '../../models/training-center.model';
import { TrainingCenterService } from '../../services/training-center.service';

@Component({
  selector: 'app-manage-centers',
  standalone: true,
  imports: [AdminNav, ReactiveFormsModule],
  templateUrl: './manage-center.html',
  styleUrl: './manage-center.css'
})
export class ManageCenters {

  private centerService = inject(TrainingCenterService);

  editingId: number | null = null;

  showForm = false;

  message = '';

  centerForm = new FormGroup({

    name: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    }),

    location: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    }),

    description: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    }),

    accreditationStatus: new FormControl('Active', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^(Active|Inactive)$/)
      ]
    }),

    accreditationDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })

  });

  // Get all centers

  get centers(): readonly TrainingCenter[] {
    return this.centerService.getAllCenters();
  }

  // Open Add Form

  startAdd(): void {

    this.editingId = null;
    this.message = '';

    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });

    this.showForm = true;

  }

  // Open Edit Form

  editCenter(center: TrainingCenter): void {

    this.editingId = center.id;
    this.message = '';

    this.centerForm.setValue({
      name: center.name,
      location: center.location,
      description: center.description,
      accreditationStatus: center.accreditationStatus,
      accreditationDate: center.accreditationDate
    });

    this.centerForm.markAsUntouched();

    this.showForm = true;

  }

  // Save Center

  saveCenter(): void {

    if (this.centerForm.invalid) {

      this.centerForm.markAllAsTouched();
      return;

    }

    const data = this.centerForm.getRawValue();

    data.name = data.name.trim();
    data.location = data.location.trim();
    data.description = data.description.trim();

    if (this.editingId === null) {

      this.centerService.addCenter(data);

      this.message =
        'Training center added successfully.';

    } else {

      const updated = this.centerService.updateCenter(
        this.editingId,
        data
      );

      if (!updated) {

        this.message = 'Training center not found.';
        return;

      }

      this.message =
        'Training center updated successfully.';

    }

    this.closeForm();

  }

  // Withdraw Accreditation

  withdrawCenter(center: TrainingCenter): void {

    const confirmed = window.confirm(
      `Withdraw accreditation for ${center.name}?`
    );

    if (confirmed) {

      if (this.centerService.withdrawAccreditation(center.id)) {

        if (this.editingId === center.id) {
          this.closeForm();
        }

        this.message =
          'Accreditation withdrawn successfully.';

      }

    }

  }

  // Close Form

  closeForm(): void {

    this.showForm = false;
    this.editingId = null;

    this.centerForm.reset();

  }

}
