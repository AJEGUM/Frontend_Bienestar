import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CambiarContrasenaService } from '../../../services/crearContraseña/crear-contraseña';

@Component({
  selector: 'app-cambiar-contrasena',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './crear-contrasena.html',
  styleUrls: ['./crear-contrasena.css']
})
export class CambiarContrasenaComponent implements OnInit {
  token = '';
  nuevaContrasena = '';
  confirmacion = '';
  mensaje = '';
  error = '';

  cargando = true;
  tokenValido = false;
  errorToken = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cambiarContrasenaService: CambiarContrasenaService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
      if (!this.token) {
        this.cargando = false;
        this.errorToken = 'Falta el token en el enlace';
        return;
      }

      // Validar token al cargar
      this.cambiarContrasenaService.validarToken(this.token).subscribe({
        next: _ => {
          this.tokenValido = true;
          this.cargando = false;
        },
        error: err => {
          this.tokenValido = false;
          this.cargando = false;
          this.errorToken = err.error?.error || 'Enlace inválido o expirado';
        }
      });
    });
  }

  cambiarContrasena(): void {
    this.error = '';
    this.mensaje = '';

    if (this.nuevaContrasena !== this.confirmacion) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }

    this.cambiarContrasenaService.cambiarContrasena(this.token, this.nuevaContrasena).subscribe({
      next: () => {
        this.mensaje = 'Contraseña creada correctamente';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: err => {
        this.error = err.error?.error || 'No se pudo crear la contraseña';
      }
    });
  }
}
