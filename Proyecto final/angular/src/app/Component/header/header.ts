import { Component, inject } from '@angular/core';
import { AuthService } from '../../Services/authService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
servicio = inject(AuthService);
ruta= inject(Router);
loading: boolean = false; 
logout() {
    this.loading = true;
  this.servicio.logout().subscribe({
    next: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      this.servicio.isLogged.set(false);
      this.ruta.navigate(['/']);
      this.loading = false;
    },
  });
}
}