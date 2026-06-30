import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ReservasService {
   private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  crearReserva(data:any)
  {
    return this.http.post(
      `${this.apiUrl}/reservas`,
      data
    );
  }

  comprobarReserva(viajeId:number)
  {
    return this.http.get(
      `${this.apiUrl}/reservas/comprobar/${viajeId}`
    );
  }

  cancelarReserva(viajeId:number)
  {
    return this.http.put(
      `${this.apiUrl}/reservas/cancelar/${viajeId}`,
      {}
    );
  }
}
