import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ResenasService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  getResenasByViaje(viajeId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/viajes/${viajeId}/resenas`);
  }

  getTodasResenas(viajeId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/viajes/${viajeId}/resenas-todas`);
  }

  crearResena(data: any) {
    return this.http.post(`${this.apiUrl}/resenas`, data);
  }
  getRanking() {
    return this.http.get<any[]>(`${this.apiUrl}/ranking`);
  }

  getEstadisticasViaje(id: number) {
    return this.http.get<any>(`${this.apiUrl}/estadisticas-viaje/${id}`);
  }

  miResena(viajeId: number) {
    return this.http.get<any>(`${this.apiUrl}/mi-resena/${viajeId}`);
  }

  editarResena(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/resenas/${id}`, data);
  }

  eliminarResena(id: number) {
    return this.http.delete(`${this.apiUrl}/resenas/${id}`);
  }
}
