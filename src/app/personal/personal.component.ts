import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-personal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './personal.component.html',
    styleUrls: ['./personal.component.scss']
})
export class PersonalComponent implements OnInit {
    personal: any[] = [];
    nuevoPersonal: any = {
        id: null,
        nombre: '',
        cargo: '',
        especialidad: '',
        telefono: '',
        email: ''
    };
    mensaje: string = '';

    constructor(private apiService: ApiService, private cd: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.obtenerPersonal();
    }

    obtenerPersonal() {
        this.apiService.getPersonal().subscribe(
            data => {
                this.personal = data;
                this.cd.detectChanges();
            },
            error => {
                console.error('Error al obtener personal', error);
            }
        );
    }

    registrarPersonal() {
        if (!this.nuevoPersonal.nombre || !this.nuevoPersonal.cargo) {
            Swal.fire({
                icon: 'warning',
                title: 'Campos incompletos',
                text: 'Por favor complete los campos obligatorios (Nombre, Cargo).'
            });
            return;
        }

        if (this.nuevoPersonal.id) {
            // Actualizar
            this.apiService.updatePersonal(this.nuevoPersonal.id, this.nuevoPersonal).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Actualizado!',
                        text: 'Personal actualizado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerPersonal();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al actualizar personal', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al actualizar el personal'
                    });
                }
            );
        } else {
            // Crear
            this.apiService.createPersonal(this.nuevoPersonal).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Registrado!',
                        text: 'Personal registrado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerPersonal();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al registrar personal', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al registrar el personal'
                    });
                }
            );
        }
    }

    eliminarPersonal(id: number) {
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
                this.apiService.deletePersonal(id).subscribe(
                    response => {
                        Swal.fire(
                            '¡Eliminado!',
                            'El miembro del personal ha sido eliminado.',
                            'success'
                        );
                        this.obtenerPersonal();
                    },
                    error => {
                        console.error('Error al eliminar personal', error);
                        Swal.fire(
                            'Error',
                            'No se pudo eliminar el miembro del personal.',
                            'error'
                        );
                    }
                );
            }
        });
    }

    editarPersonal(personal: any) {
        this.nuevoPersonal = { ...personal };
        window.scrollTo(0, 0);
    }

    limpiarFormulario() {
        this.nuevoPersonal = { id: null, nombre: '', cargo: '', especialidad: '', telefono: '', email: '' };
    }
}
