import { Injectable, inject, signal, computed } from '@angular/core';

import { User } from '../models/user.model';
import { users } from '../data/users.data';

import { TrainingCenterService } from './training-center.service';
import { TrainerService } from './trainer.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private centerService = inject(TrainingCenterService);

  private trainerService = inject(TrainerService);

  private accounts = signal<User[]>([...users]);

  private sessionKey = 'cambridge_session';

  private loggedInUser =
    signal<Omit<User, 'password'> | null>(null);

  readonly currentUser = this.loggedInUser.asReadonly();

  readonly isAuthenticated = computed(() => {

    return this.currentUser() !== null;

  });

  readonly dashboardRoute = computed(() => {

    switch (this.currentUser()?.role) {

      case 'Admin':
        return '/admin';

      case 'TrainingCenter':
        return '/center';

      case 'Trainer':
        return '/trainer';

      default:
        return '/';

    }

  });

  constructor() {

    this.restoreSession();

  }

  // Login

  login(username: string, password: string): boolean {

    const user = this.accounts().find(account =>

      account.username.toLowerCase() ===
        username.trim().toLowerCase() &&

      account.password === password

    );

    if (!user || !this.isValidAccount(user)) {

      return false;

    }

    this.setCurrentUser(user);

    sessionStorage.setItem(
      this.sessionKey,
      String(user.id)
    );

    return true;

  }

  // Logout

  logout(): void {

    this.loggedInUser.set(null);

    sessionStorage.removeItem(this.sessionKey);

  }

  // Check Role

  hasRole(role: string): boolean {

    return this.currentUser()?.role === role;

  }

  // Register Account

  register(
    username: string,
    password: string,
    role: string,
    linkedId: number
  ): boolean {

    const cleanUsername = username.trim();

    if (
      !cleanUsername ||
      password.length < 8
    ) {

      return false;

    }

    const usernameExists = this.accounts().some(
      account => account.username.toLowerCase() ===
        cleanUsername.toLowerCase()
    );

    if (usernameExists) {

      return false;

    }

    if (
      role !== 'TrainingCenter' &&
      role !== 'Trainer'
    ) {

      return false;

    }

    const newUser: User = {

      id: Math.max(
        0,
        ...this.accounts().map(account => account.id)
      ) + 1,

      username: cleanUsername,

      password: password,

      role: role

    };

    if (role === 'TrainingCenter') {

      newUser.trainingCenterId = linkedId;

    } else {

      newUser.trainerId = linkedId;

    }

    if (!this.isValidAccount(newUser)) {

      return false;

    }

    this.accounts.update(accounts => [

      ...accounts,

      newUser

    ]);

    return true;

  }

  // Validate Account Relationships

  private isValidAccount(user: User): boolean {

    if (user.role === 'Admin') {

      return true;

    }

    if (user.role === 'TrainingCenter') {

      return user.trainingCenterId !== undefined &&
        !!this.centerService.getCenterById(
          user.trainingCenterId
        );

    }

    if (user.role === 'Trainer') {

      return user.trainerId !== undefined &&
        !!this.trainerService.getTrainerById(
          user.trainerId
        );

    }

    return false;

  }

  // Save Current User Without Password

  private setCurrentUser(user: User): void {

    const { password, ...safeUser } = user;

    this.loggedInUser.set(safeUser);

  }

  // Restore Session

  private restoreSession(): void {

    const sessionId =
      sessionStorage.getItem(this.sessionKey);

    if (sessionId === null) {

      return;

    }

    const user = this.accounts().find(

      account => String(account.id) === sessionId

    );

    if (user && this.isValidAccount(user)) {

      this.setCurrentUser(user);

    } else {

      sessionStorage.removeItem(this.sessionKey);

    }

  }

}
