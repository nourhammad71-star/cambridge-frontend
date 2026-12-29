import { Component, inject } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { AdminNav } from '../admin-nav/admin-nav';

import { Trainer } from '../../models/trainer.model';
import { TrainingCenter } from '../../models/training-center.model';

import { TrainerService } from '../../services/trainer.service';
import { TrainingCenterService } from '../../services/training-center.service';

@Component({
  selector: 'app-manage-trainers',
  standalone: true,
  imports: [AdminNav, ReactiveFormsModule],
  templateUrl: './manage-trainers.html',
  styleUrl: './manage-trainers.css'
})
export class ManageTrainers {

  private trainerService = inject(TrainerService);

  private centerService = inject(TrainingCenterService);

  editingId: number | null = null;

  showForm = false;

  message = '';

  formError = '';

  // Reactive Form

  trainerForm = new FormGroup({

    name: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    }),

    specialization: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/)
      ]
    }),

    trainingCenterId: new FormControl<number | null>(
      null,
      Validators.required
    ),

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

  // Get all trainers

  get trainers(): readonly Trainer[] {
    return this.trainerService.getAllTrainers();
  }

  // Get training centers

  get centers(): readonly TrainingCenter[] {
    return this.centerService.getAllCenters();
  }

  // Get center name

  getCenterName(id: number): string {

    const center = this.centerService.getCenterById(id);

    return center ? center.name : 'Unknown Center';

  }

  // Open Add Form

  startAdd(): void {

    this.editingId = null;
    this.message = '';
    this.formError = '';

    this.trainerForm.reset({
      name: '',
      specialization: '',
      trainingCenterId: null,
      accreditationStatus: 'Active',
      accreditationDate: ''
    });

    this.showForm = true;

  }

  // Open Edit Form

  editTrainer(trainer: Trainer): void {

    this.editingId = trainer.id;
    this.message = '';
    this.formError = '';

    this.trainerForm.setValue({
      name: trainer.name,
      specialization: trainer.specialization,
      trainingCenterId: trainer.trainingCenterId,
      accreditationStatus: trainer.accreditationStatus,
      accreditationDate: trainer.accreditationDate
    });

    this.trainerForm.markAsUntouched();

    this.showForm = true;

  }

  // Save Trainer

  saveTrainer(): void {

    this.formError = '';

    if (this.trainerForm.invalid) {

      this.trainerForm.markAllAsTouched();
      return;

    }

    const value = this.trainerForm.getRawValue();

    if (
      value.trainingCenterId === null ||
      !this.centerService.getCenterById(
        value.trainingCenterId
      )
    ) {

      this.formError = 'Please select a valid training center.';
      return;

    }

    const data: Omit<Trainer, 'id'> = {

      name: value.name.trim(),

      specialization: value.specialization.trim(),

      trainingCenterId: value.trainingCenterId,

      accreditationStatus: value.accreditationStatus,

      accreditationDate: value.accreditationDate

    };

    if (this.editingId === null) {

      const added = this.trainerService.addTrainer(data);

      if (!added) {
        this.formError = 'Unable to add trainer.';
        return;
      }

      this.message = 'Trainer added successfully.';

    } else {

      const updated = this.trainerService.updateTrainer(
        this.editingId,
        data
      );

      if (!updated) {
        this.formError = 'Unable to update trainer.';
        return;
      }

      this.message = 'Trainer updated successfully.';

    }

    this.closeForm();

  }

  // Withdraw Accreditation

  withdrawTrainer(trainer: Trainer): void {

    const confirmed = window.confirm(
      `Withdraw accreditation for ${trainer.name}?`
    );

    if (confirmed) {

      if (
        this.trainerService.withdrawAccreditation(trainer.id)
      ) {

        if (this.editingId === trainer.id) {
          this.closeForm();
        }

        this.message =
          'Trainer accreditation withdrawn successfully.';

      }

    }

  }

  // Close Form

  closeForm(): void {

    this.showForm = false;

    this.editingId = null;

    this.formError = '';

    this.trainerForm.reset();

  }

}
