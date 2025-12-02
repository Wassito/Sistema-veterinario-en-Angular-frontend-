import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pacientes.html',
  styleUrls: ['./pacientes.scss']
})
export class Pacientes implements OnInit {
  mascotas: any[] = [];
  clientes: any[] = [];
  nuevaMascota: any = {
    id: null,
    nombre: '',
    especie: '',
    raza: '',
    edad: null,
    peso: null,
    id_cliente: null
  };
  mensaje: string = '';

  constructor(private apiService: ApiService, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.obtenerMascotas();
    this.obtenerClientes();
  }

  obtenerMascotas() {
    this.apiService.getMascotas().subscribe(
      data => {
        this.mascotas = data;
        this.cd.detectChanges();
      },
      error => {
        console.error('Error al obtener mascotas', error);
      }
    );
  }

  obtenerClientes() {
    this.apiService.getClientes().subscribe(
      data => {
        this.clientes = data;
      },
      error => {
        console.error('Error al obtener clientes', error);
      }
    );
  }

  registrarMascota() {
    if (!this.nuevaMascota.nombre || !this.nuevaMascota.especie || !this.nuevaMascota.id_cliente) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor complete los campos obligatorios (Nombre, Especie, Dueño).'
      });
      return;
    }

    if (this.nuevaMascota.id) {
      // Actualizar
      this.apiService.updateMascota(this.nuevaMascota.id, this.nuevaMascota).subscribe(
        response => {
          Swal.fire({
            icon: 'success',
            title: '¡Actualizada!',
            text: 'Mascota actualizada con éxito',
            timer: 2000,
            showConfirmButton: false
          });
          this.obtenerMascotas();
          this.limpiarFormulario();
        },
        error => {
          console.error('Error al actualizar mascota', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Hubo un problema al actualizar la mascota'
          });
        }
      );
    } else {
      // Crear
      this.apiService.createMascota(this.nuevaMascota).subscribe(
        response => {
          Swal.fire({
            icon: 'success',
            title: '¡Registrada!',
            text: 'Mascota registrada con éxito',
            timer: 2000,
            showConfirmButton: false
          });
          this.obtenerMascotas();
          this.limpiarFormulario();
        },
        error => {
          console.error('Error al registrar mascota', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Hubo un problema al registrar la mascota'
          });
        }
      );
    }
  }

  eliminarMascota(id: number) {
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
        this.apiService.deleteMascota(id).subscribe(
          response => {
            Swal.fire(
              '¡Eliminada!',
              'La mascota ha sido eliminada.',
              'success'
            );
            this.obtenerMascotas();
          },
          error => {
            console.error('Error al eliminar mascota', error);
            Swal.fire(
              'Error',
              'No se pudo eliminar la mascota.',
              'error'
            );
          }
        );
      }
    });
  }

  editarMascota(mascota: any) {
    this.nuevaMascota = { ...mascota };
    window.scrollTo(0, 0);
  }

  limpiarFormulario() {
    this.nuevaMascota = { id: null, nombre: '', especie: '', raza: '', edad: null, peso: null, id_cliente: null };
  }
}
