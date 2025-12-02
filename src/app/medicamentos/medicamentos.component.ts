import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-medicamentos',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './medicamentos.component.html',
    styleUrls: ['./medicamentos.component.scss']
})
export class MedicamentosComponent implements OnInit {
    medicamentos: any[] = [];
    nuevoMedicamento: any = {
        id: null,
        nombre: '',
        descripcion: '',
        precio: null,
        stock: null
    };
    mensaje: string = '';

    constructor(private apiService: ApiService, private cd: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.obtenerMedicamentos();
    }

    obtenerMedicamentos() {
        this.apiService.getMedicamentos().subscribe(
            data => {
                this.medicamentos = data;
                this.cd.detectChanges();
            },
            error => {
                console.error('Error al obtener medicamentos', error);
            }
        );
    }

    registrarMedicamento() {
        if (!this.nuevoMedicamento.nombre || !this.nuevoMedicamento.precio) {
            Swal.fire({
                icon: 'warning',
                title: 'Campos incompletos',
                text: 'Por favor complete los campos obligatorios (Nombre, Precio).'
            });
            return;
        }

        if (this.nuevoMedicamento.id) {
            // Actualizar
            this.apiService.updateMedicamento(this.nuevoMedicamento.id, this.nuevoMedicamento).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Actualizado!',
                        text: 'Medicamento actualizado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerMedicamentos();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al actualizar medicamento', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al actualizar el medicamento'
                    });
                }
            );
        } else {
            // Crear
            this.apiService.createMedicamento(this.nuevoMedicamento).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Registrado!',
                        text: 'Medicamento registrado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerMedicamentos();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al registrar medicamento', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al registrar el medicamento'
                    });
                }
            );
        }
    }

    eliminarMedicamento(id: number) {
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
                this.apiService.deleteMedicamento(id).subscribe(
                    response => {
                        Swal.fire(
                            '¡Eliminado!',
                            'El medicamento ha sido eliminado.',
                            'success'
                        );
                        this.obtenerMedicamentos();
                    },
                    error => {
                        console.error('Error al eliminar medicamento', error);
                        Swal.fire(
                            'Error',
                            'No se pudo eliminar el medicamento.',
                            'error'
                        );
                    }
                );
            }
        });
    }

    editarMedicamento(medicamento: any) {
        this.nuevoMedicamento = { ...medicamento };
        window.scrollTo(0, 0);
    }

    limpiarFormulario() {
        this.nuevoMedicamento = { id: null, nombre: '', descripcion: '', precio: null, stock: null };
    }
}
