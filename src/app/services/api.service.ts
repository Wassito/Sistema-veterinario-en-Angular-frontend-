import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private apiUrl = 'http://localhost:3000/api';

    constructor(private http: HttpClient) { }

    // Clientes
    getClientes(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/clientes`);
    }

    createCliente(cliente: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/clientes`, cliente);
    }

    deleteCliente(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/clientes/${id}`);
    }

    updateCliente(id: number, cliente: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/clientes/${id}`, cliente);
    }

    // Mascotas
    getMascotas(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/mascotas`);
    }

    createMascota(mascota: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/mascotas`, mascota);
    }

    deleteMascota(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/mascotas/${id}`);
    }

    updateMascota(id: number, mascota: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/mascotas/${id}`, mascota);
    }

    // Citas
    getCitas(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/citas`);
    }

    createCita(cita: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/citas`, cita);
    }

    deleteCita(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/citas/${id}`);
    }

    updateCita(id: number, cita: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/citas/${id}`, cita);
    }

    // Medicamentos
    getMedicamentos(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/medicamentos`);
    }

    createMedicamento(medicamento: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/medicamentos`, medicamento);
    }

    deleteMedicamento(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/medicamentos/${id}`);
    }

    updateMedicamento(id: number, medicamento: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/medicamentos/${id}`, medicamento);
    }

    // Adopciones
    getAdopciones(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/adopciones`);
    }

    createAdopcion(adopcion: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/adopciones`, adopcion);
    }

    deleteAdopcion(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/adopciones/${id}`);
    }

    updateAdopcion(id: number, adopcion: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/adopciones/${id}`, adopcion);
    }

    // Personal
    getPersonal(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/personal`);
    }

    createPersonal(personal: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/personal`, personal);
    }

    deletePersonal(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/personal/${id}`);
    }

    updatePersonal(id: number, personal: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/personal/${id}`, personal);
    }

    // Dashboard
    getDashboardStats(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/dashboard/stats`);
    }
}
