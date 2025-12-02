import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-adopciones',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './adopciones.component.html',
    styleUrls: ['./adopciones.component.scss']
})
export class AdopcionesComponent implements OnInit {
    adopciones: any[] = [];
    nuevaAdopcion: any = {
        id: null,
        nombre_mascota: '',
        especie: '',
        edad: null,
        descripcion: '',
        estado: 'Disponible'
    };
    mensaje: string = '';

    constructor(private apiService: ApiService, private cd: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.obtenerAdopciones();
    }

    obtenerAdopciones() {
        this.apiService.getAdopciones().subscribe(
            data => {
                this.adopciones = data;
                this.cd.detectChanges();
            },
            error => {
                console.error('Error al obtener adopciones', error);
            }
        );
    }

    registrarAdopcion() {
        if (!this.nuevaAdopcion.nombre_mascota || !this.nuevaAdopcion.especie) {
            Swal.fire({
                icon: 'warning',
                title: 'Campos incompletos',
                text: 'Por favor complete los campos obligatorios (Nombre, Especie).'
            });
            return;
        }

        if (this.nuevaAdopcion.id) {
            // Actualizar
            this.apiService.updateAdopcion(this.nuevaAdopcion.id, this.nuevaAdopcion).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Actualizado!',
                        text: 'Candidato actualizado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerAdopciones();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al actualizar adopción', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al actualizar la adopción'
                    });
                }
            );
        } else {
            // Crear
            this.apiService.createAdopcion(this.nuevaAdopcion).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Registrado!',
                        text: 'Candidato registrado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerAdopciones();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al registrar adopción', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al registrar la adopción'
                    });
                }
            );
        }
    }

    eliminarAdopcion(id: number) {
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
                this.apiService.deleteAdopcion(id).subscribe(
                    response => {
                        Swal.fire(
                            '¡Eliminado!',
                            'El candidato ha sido eliminado.',
                            'success'
                        );
                        this.obtenerAdopciones();
                    },
                    error => {
                        console.error('Error al eliminar adopción', error);
                        Swal.fire(
                            'Error',
                            'No se pudo eliminar el candidato.',
                            'error'
                        );
                    }
                );
            }
        });
    }

    editarAdopcion(adopcion: any) {
        this.nuevaAdopcion = { ...adopcion };
        window.scrollTo(0, 0);
    }

    limpiarFormulario() {
        this.nuevaAdopcion = { id: null, nombre_mascota: '', especie: '', edad: null, descripcion: '', estado: 'Disponible' };
    }
}
