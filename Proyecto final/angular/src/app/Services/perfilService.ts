import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PerfilService{
    private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  obtenerPerfil() {
    return this.http.get(`${this.apiUrl}/perfil`);
  }

  crearSolicitud(datos: any) {
    return this.http.post(
      `${this.apiUrl}/solicitudes-personalizadas`,
      datos
    );
  }
}
