import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ViajesService {
    private apiUrl = 'http://localhost:8000/api/viajes';

  constructor(private http: HttpClient) {}

getViajes(filtros?: any) {
  return this.http.get<any[]>(this.apiUrl, {
    params: filtros
  });
}

getViajeById(id: number) {
  return this.http.get<any>(`http://localhost:8000/api/viajes/${id}`);
}

}