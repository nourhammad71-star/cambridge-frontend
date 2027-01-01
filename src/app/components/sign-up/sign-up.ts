import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl
} from '@angular/forms';

import { AuthService } from '../../services/auth.service';
import { TrainingCenterService } from '../../services/training-center.service';
import { TrainerService } from '../../services/trainer.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {

  private authService = inject(AuthService);

  private centerService = inject(TrainingCenterService);

  private trainerService = inject(TrainerService);

  successMessage = '';

  errorMessage = '';

  registerForm = new FormGroup({

    username: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(8)
      ]
    }),

    confirmPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    role: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    linkedId: new FormControl<number | null>(
      null,
      Validators.required
    )

  }, {

    validators: (control: AbstractControl) => {

      const password = control.get('password')?.value;

      const confirmPassword =
        control.get('confirmPassword')?.value;

      return password === confirmPassword
        ? null
        : { passwordMismatch: true };

    }

  });

  get centers() {

    return this.centerService.getAllCenters();

  }

  get trainers() {

    return this.trainerService.getAllTrainers();

  }

  onRoleChange(): void {

    this.registerForm.controls.linkedId.reset();

    this.successMessage = '';

    this.errorMessage = '';

  }

  register(): void {

    this.successMessage = '';

    this.errorMessage = '';

    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      return;

    }

    const {
      username,
      password,
      role,
      linkedId
    } = this.registerForm.getRawValue();

    if (!username.trim()) {

      this.errorMessage = 'Username is required.';

      return;

    }

    if (
      role !== 'TrainingCenter' &&
      role !== 'Trainer'
    ) {

      this.errorMessage = 'Invalid account type.';

      return;

    }

    if (linkedId === null) {

      this.errorMessage = 'Please select a valid account.';

      return;

    }

    const registered = this.authService.register(
      username,
      password,
      role,
      linkedId
    );

    if (!registered) {

      this.errorMessage =
        'Username already exists or account information is invalid.';

      return;

    }

    this.successMessage =
      'Account created successfully. You can now sign in.';

    this.registerForm.reset();

  }

}
