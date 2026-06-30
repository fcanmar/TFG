import { inject } from "@angular/core";
import { AuthService } from "../Services/authService";
import { Router } from "@angular/router";

export function guardarLoginGuard() {
const servicio = inject(AuthService);
  const router = inject(Router); 

  if (servicio.comprobarToker()) {
    return true;
  }
  
alert('Debes iniciar sesión para acceder a esta página');
  return router.createUrlTree(['/']);

}