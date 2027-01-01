import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css'
})
export class SignIn {

  private authService = inject(AuthService);

  private router = inject(Router);

  errorMessage = '';

  loginForm = new FormGroup({

    username: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })

  });

  signIn(): void {

    this.errorMessage = '';

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;
    }

    const { username, password } =
      this.loginForm.getRawValue();

    const success = this.authService.login(
      username,
      password
    );

    if (!success) {

      this.errorMessage = 'Invalid username or password.';

      return;
    }

    this.router.navigateByUrl(
      this.authService.dashboardRoute()
    );

  }

}
