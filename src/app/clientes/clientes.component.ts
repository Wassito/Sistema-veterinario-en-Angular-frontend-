import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-clientes',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './clientes.component.html',
    styleUrls: ['./clientes.component.scss']
})
export class ClientesComponent implements OnInit {
    clientes: any[] = [];
    nuevoCliente: any = {
        id: null,
        nombre: '',
        telefono: '',
        correo: '',
        direccion: ''
    };
    mensaje: string = '';

    constructor(private apiService: ApiService, private cd: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.obtenerClientes();
    }

    obtenerClientes() {
        this.apiService.getClientes().subscribe(
            data => {
                this.clientes = data;
                this.cd.detectChanges();
            },
            error => {
                console.error('Error al obtener clientes', error);
            }
        );
    }

    registrarCliente() {
        if (!this.nuevoCliente.nombre || !this.nuevoCliente.telefono) {
            Swal.fire({
                icon: 'warning',
                title: 'Campos incompletos',
                text: 'Por favor complete los campos obligatorios (Nombre, Teléfono).'
            });
            return;
        }

        if (this.nuevoCliente.id) {
            // Actualizar
            this.apiService.updateCliente(this.nuevoCliente.id, this.nuevoCliente).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Actualizado!',
                        text: 'Cliente actualizado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerClientes();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al actualizar cliente', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al actualizar el cliente'
                    });
                }
            );
        } else {
            // Crear
            this.apiService.createCliente(this.nuevoCliente).subscribe(
                response => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Registrado!',
                        text: 'Cliente registrado con éxito',
                        timer: 2000,
                        showConfirmButton: false
                    });
                    this.obtenerClientes();
                    this.limpiarFormulario();
                },
                error => {
                    console.error('Error al registrar cliente', error);
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al registrar el cliente'
                    });
                }
            );
        }
    }

    eliminarCliente(id: number) {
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
                this.apiService.deleteCliente(id).subscribe(
                    response => {
                        Swal.fire(
                            '¡Eliminado!',
                            'El cliente ha sido eliminado.',
                            'success'
                        );
                        this.obtenerClientes();
                    },
                    error => {
                        console.error('Error al eliminar cliente', error);
                        Swal.fire(
                            'Error',
                            'No se pudo eliminar el cliente.',
                            'error'
                        );
                    }
                );
            }
        });
    }

    editarCliente(cliente: any) {
        this.nuevoCliente = { ...cliente }; // Copiar datos al formulario
        window.scrollTo(0, 0); // Ir arriba para ver el formulario
    }

    limpiarFormulario() {
        this.nuevoCliente = { id: null, nombre: '', telefono: '', correo: '', direccion: '' };
    }
}
