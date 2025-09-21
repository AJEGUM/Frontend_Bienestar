import { Routes } from '@angular/router';
import { Sidebar } from './components/side-bar/side-bar';
import { authGuard } from './guards/auth-guard';
import { CambiarContrasenaComponent } from './pages/publico/crear-contrasena/crear-contrasena';

export const routes: Routes = [
  // Rutas públicas
  { path: 'formulario', loadComponent: () => import('./pages/publico/formulario/formulario').then(m => m.Formulario) },
  { path: 'login', loadComponent: () => import('./pages/publico/login/login').then(m => m.Login) },
  { path: 'crear-contraseña', component: CambiarContrasenaComponent },

  // Rutas protegidas (panel con sidebar)
  {
    path: '',
    component: Sidebar,
    canActivate: [authGuard],
    children: [
      // Panel de administrador
      {
        path: 'panelAdmin',
        children: [
          { path: 'usuarios', loadComponent: () => import('./pages/panelAdmin/usuarios/usuarios').then(m => m.UsuariosPages) },
          { path: 'citas_aprendices', loadComponent: () => import('./pages/panelAdmin/citas_aprendices/citas').then(m => m.Citas) },
          { path: 'citas_instructores', loadComponent: () => import('./pages/panelAdmin/citas_instructores/citas-remitidas/citas-remitidas').then(m => m.CitasRemitidas) },
          { path: 'citas_comite', loadComponent: () => import('./pages/panelAdmin/citas_comite/citas-comite/citas-comite').then(m => m.CitasComite) }
        ]
      },

      // Panel de psicólogo
      {
        path: 'panelPsicologo',
        children: [
          { path: 'citas', loadComponent: () => import('./pages/panelPsicologo/citas/citasDePsicologo').then(m => m.CitasDePsicologo) },
          { path: 'citas-en-proceso', loadComponent: () => import('./pages/panelPsicologo/citas-en-proceso/citas-en-proceso').then(m => m.CitasEnProceso) },
          { path: 'citasFinalizadas', loadComponent: () => import('./pages/panelPsicologo/citas-finalizadas/citas-finalizadas').then(m => m.CitasFinalizadas) }
        ]
      },

      // Panel de instructor
      {
        path: 'panelInstructor',
        children: [
          { path: 'remitirAprendiz', loadComponent: () => import('./pages/panelInstructor/remitir-aprendiz/remitir-aprendiz').then(m => m.RemisionAprendizComponent) },
          { path: 'panel-citas-enviadas', loadComponent: () => import('./pages/panelInstructor/panel-citas-enviadas/panel-citas-enviadas').then(m => m.PanelCitasEnviadas) }
        ]
      },

            // Panel de comite
      {
        path: 'panelComite',
        children: [
          { path: 'remitir-aprendiz', loadComponent: () => import('./pages/panelComite/remitir-aprendiz/remitir-aprendiz').then(m => m.RemitirAprendiz) },
          { path: 'panel-citas-enviadas', loadComponent: () => import('./pages/panelComite/panel-citas-enviadas/panel-citas-enviadas').then(m => m.PanelCitasEnviadas) }
        ]
      }
    ]
  },

  // Redirección por defecto
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Página no encontrada (wildcard)
  { path: '**', redirectTo: 'login' }
];
