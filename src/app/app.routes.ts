import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'bienvenida',
    pathMatch: 'full',
  },
  {
    path: 'bienvenida',
    loadComponent: () => import('./pages/bienvenida/bienvenida.page').then( m => m.BienvenidaPage)
  },
  {
    path: 'seleccion-novedad',
    loadComponent: () => import('./pages/seleccion-novedad/seleccion-novedad.page').then( m => m.SeleccionNovedadPage)
  },
  {
    path: 'registro-aviso',
    // RUTA CORREGIDA: registro-aviso NO está dentro de pages
    loadComponent: () => import('./registro-aviso/registro-aviso.page').then( m => m.RegistroAvisoPage)
  },
  {
    path: 'registro-actividad',
    loadComponent: () => import('./pages/registro-actividad/registro-actividad.page').then( m => m.RegistroActividadPage)
  },
  {
    path: 'gestion-usuarios',
    loadComponent: () => import('./pages/gestion-usuarios/gestion-usuarios.page').then( m => m.GestionUsuariosPage)
  },
];