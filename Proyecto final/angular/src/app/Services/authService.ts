import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'token';

  isLogged = signal<boolean>(this.comprobarToker());

  constructor(
    private http: HttpClient
  ) {}

login(email: string, password: string) {
  return this.http.post<any>('http://localhost:8000/api/usuarios/login', {
    email,
    password,
  });
}

  register(nombre: string, email: string, password: string) {
    return this.http.post<any>('http://localhost:8000/api/usuarios/register', {
      nombre,
      email,
      password,
    });
  }

  logout() {
    return this.http.post('http://localhost:8000/api/usuarios/logout', {});

  }

  comprobarToker() {
    if (localStorage.getItem(this.tokenKey)) {
      return true;
    }
    return false;
  }


  obtenerUsuario() {
    return JSON.parse(
      localStorage.getItem('usuario') || '{}'
    );
  }

  esAdmin() {
    return this.obtenerUsuario().rol === 'admin';
  }
}
