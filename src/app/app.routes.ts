import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Citas } from './citas/citas';
import { Pacientes } from './pacientes/pacientes';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'citas', component: Citas },
    { path: 'clientes', loadComponent: () => import('./clientes/clientes.component').then(m => m.ClientesComponent) },
    { path: 'pacientes', component: Pacientes },
    { path: 'medicamentos', loadComponent: () => import('./medicamentos/medicamentos.component').then(m => m.MedicamentosComponent) },
    { path: 'adopciones', loadComponent: () => import('./adopciones/adopciones.component').then(m => m.AdopcionesComponent) },
    { path: 'personal', loadComponent: () => import('./personal/personal.component').then(m => m.PersonalComponent) },
    { path: '**', redirectTo: '' }
];
