import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  stats: any = {
    citas_hoy: 0,
    pacientes_total: 0,
    medicamentos_bajo_stock: 0,
    adopciones_pendientes: 0
  };
  errorMessage: string = '';

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.apiService.getDashboardStats().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        this.stats = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener estadísticas', error);
        this.errorMessage = 'Error de conexión: ' + error.message;
        this.cdr.detectChanges();
      }
    });
  }
}
