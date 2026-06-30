import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../../Services/authService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-register',
  standalone: false,
  templateUrl: './login-register.html',
  styleUrl: './login-register.css',
})
export class LoginRegister {
  constructor(
    private auth: AuthService,
    private ruta: Router,
  ) {}
  loading: boolean = false;
  errorMessage: string = '';
  errorMessage2: string = '';
  successMessage: string = '';

  login(form: NgForm) {
    this.loading = true;
    this.errorMessage = '';

    this.auth.login(form.value.email, form.value.password).subscribe({
      next: (res) => {
        this.loading = false;
        localStorage.setItem('token', res.token);
        localStorage.setItem('usuario', JSON.stringify(res.usuario));
        this.auth.isLogged.set(true);
        this.ruta.navigate(['/inicio']);
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 401) {
          this.errorMessage = 'Credenciales incorrectas';
        } else {
          this.errorMessage = 'Error en el servidor';
        }
        this.ruta.navigateByUrl('/', { skipLocationChange: true }).then(() => {
          this.ruta.navigate(['']);
        });

        form.reset();
      },
    });
  }

  register(form: NgForm) {
    this.loading = true;
    this.successMessage = '';
    this.errorMessage2 = '';
    this.auth.register(form.value.nombre, form.value.email, form.value.password).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Usuario creado correctamente';
        form.reset();

        this.ruta.navigateByUrl('/', { skipLocationChange: true }).then(() => {
          this.ruta.navigate(['']);
        });
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 422) {
          this.errorMessage2 = 'Ese email ya está registrado';
        } else {
          this.errorMessage2 = 'Error al registrar usuario';
        }
        form.reset();
      },
    });
  }
}
