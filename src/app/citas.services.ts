import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  private API_URL = 'http://localhost:3000/citas';

  constructor(private http: HttpClient) {}

  crearCita(data: any): Observable<any> {
    return this.http.post(this.API_URL, data);
  }

  obtenerCitas(): Observable<any[]> {
    return this.http.get<any[]>(this.API_URL);
  }
}
