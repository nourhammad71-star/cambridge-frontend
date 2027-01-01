import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export function roleGuard(
  requiredRole: 'Admin' | 'TrainingCenter' | 'Trainer'
): CanActivateFn {

  return () => {

    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      return router.createUrlTree(['/login']);
    }

    if (!authService.hasRole(requiredRole)) {
      return router.parseUrl(
        authService.dashboardRoute()
      );
    }

    return true;

  };

}
