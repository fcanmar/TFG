import { inject } from '@angular/core';
import { Router } from '@angular/router';

export function adminGuard() {

  const router = inject(Router);

  const usuario = JSON.parse(
    localStorage.getItem('usuario') || '{}'
  );

  if (usuario.rol === 'admin') {
    return true;
  }

  alert('No tienes permisos para acceder a esta página');

  return router.createUrlTree(['/']);
}
