import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { Route, Router } from '@angular/router';

export const canActivateAuth = () => {
  //   const isLoggedIn = inject(AuthService).isAuth;
  //   if (isLoggedIn) {
  //     return true;
  //   }
  //   return inject(Router).createUrlTree(['/login']);
  return true;
};
