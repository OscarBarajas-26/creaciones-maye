import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const adminGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (await auth.hasSession()) return true;
  const path = state.url.split(/[?#]/)[0];
  return router.createUrlTree(['/admin/login'], {
    queryParams: path === '/admin' ? {} : { volver: path },
  });
};
