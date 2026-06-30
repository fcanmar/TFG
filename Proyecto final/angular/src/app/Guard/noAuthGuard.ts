import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../Services/authService';

export function noAuthGuard(): boolean | any {

  const servicio = inject(AuthService);
  const router = inject(Router);

  
  if (servicio.comprobarToker()) {
    return router.createUrlTree(['/inicio']);
  }

 
  return true;
}