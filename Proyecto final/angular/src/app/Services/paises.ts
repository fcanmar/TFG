import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Paises {
  api = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  getPaises() {
    return this.http.get(`${this.api}/paises`);
  }

  agregarPais(pais: string) {
    return this.http.post(`${this.api}/paises`, {
      pais
    });
  }

  eliminarPais(id: number) {
    return this.http.delete(
      `${this.api}/paises/${id}`
    );
  }
}
