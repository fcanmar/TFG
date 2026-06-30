import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class adminService {
  private api =
    'http://localhost:8000/api/admin';

  constructor(private http: HttpClient) {}

  usuarios() {
    return this.http.get(
      `${this.api}/usuarios`
    );
  }

  reservas() {
    return this.http.get(
      `${this.api}/reservas`
    );
  }

  viajes() {
    return this.http.get(
      `${this.api}/viajes`
    );
  }

  solicitudes() {
    return this.http.get(
      `${this.api}/solicitudes`
    );
  }

  crearViaje(datos: any) {
    return this.http.post(
      `${this.api}/viajes`,
      datos
    );
  }

  editarViaje(id: number, datos: any) {
    return this.http.put(
      `${this.api}/viajes/${id}`,
      datos
    );
  }

  eliminarViaje(id: number) {
    return this.http.delete(
      `${this.api}/viajes/${id}`
    );
  }

  aceptarSolicitud(id: number) {
    return this.http.put(
      `${this.api}/solicitudes/aceptar/${id}`,
      {}
    );
  }

  rechazarSolicitud(id: number) {
    return this.http.put(
      `${this.api}/solicitudes/rechazar/${id}`,
      {}
    );
  }

  eliminarSolicitud(id: number) {
    return this.http.delete(
      `${this.api}/solicitudes/${id}`
    );
  }
}
