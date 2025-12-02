import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './citas.html',
  styleUrls: ['./citas.scss']
})
export class Citas implements OnInit {
  citas: any[] = [];
  mascotas: any[] = [];
  nuevaCita: any = {
    id: null,
    fecha: '',
    hora: '',
    motivo: '',
    id_mascota: null
  };
  mensaje: string = '';

  constructor(private apiService: ApiService, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.obtenerCitas();
    this.obtenerMascotas();
  }

  obtenerCitas() {
    this.apiService.getCitas().subscribe(
      data => {
        this.citas = data;
        this.cd.detectChanges();
      },
      error => {
        console.error('Error al obtener citas', error);
      }
    );
  }

  obtenerMascotas() {
    this.apiService.getMascotas().subscribe(
      data => {
        this.mascotas = data;
      },
      error => {
        console.error('Error al obtener mascotas', error);
      }
    );
  }

  registrarCita() {
    if (!this.nuevaCita.fecha || !this.nuevaCita.hora || !this.nuevaCita.id_mascota) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor complete los campos obligatorios (Fecha, Hora, Paciente).'
      });
      return;
    }

    if (this.nuevaCita.id) {
      // Actualizar
      this.apiService.updateCita(this.nuevaCita.id, this.nuevaCita).subscribe(
        response => {
          Swal.fire({
            icon: 'success',
            title: '¡Actualizada!',
            text: 'Cita actualizada con éxito',
            timer: 2000,
            showConfirmButton: false
          });
          this.obtenerCitas();
          this.limpiarFormulario();
        },
        error => {
          console.error('Error al actualizar cita', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Hubo un problema al actualizar la cita'
          });
        }
      );
    } else {
      // Crear
      this.apiService.createCita(this.nuevaCita).subscribe(
        response => {
          Swal.fire({
            icon: 'success',
            title: '¡Agendada!',
            text: 'Cita agendada con éxito',
            timer: 2000,
            showConfirmButton: false
          });
          this.obtenerCitas();
          this.limpiarFormulario();
        },
        error => {
          console.error('Error al agendar cita', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Hubo un problema al agendar la cita'
          });
        }
      );
    }
  }

  eliminarCita(id: number) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "No podrás revertir esto",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.apiService.deleteCita(id).subscribe(
          response => {
            Swal.fire(
              '¡Eliminada!',
              'La cita ha sido eliminada.',
              'success'
            );
            this.obtenerCitas();
          },
          error => {
            console.error('Error al eliminar cita', error);
            Swal.fire(
              'Error',
              `No se pudo eliminar la cita. ${error.error?.error || error.error?.message || error.message}`,
              'error'
            );
          }
        );
      }
    });
  }

  editarCita(cita: any) {
    // Formatear fecha para el input date (yyyy-MM-dd)
    const fecha = new Date(cita.fecha).toISOString().split('T')[0];
    this.nuevaCita = { ...cita, fecha: fecha };
    window.scrollTo(0, 0);
  }

  limpiarFormulario() {
    this.nuevaCita = { id: null, fecha: '', hora: '', motivo: '', id_mascota: null };
  }
}
