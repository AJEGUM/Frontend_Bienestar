import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../../services/usuarios/usuarios';
import { ContratoService } from '../../../services/contratos/contrato';
import { RolService } from '../../../services/roles/roles';
import Swal from 'sweetalert2';
import { RouterModule } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.css']
})
export class UsuariosPages implements OnInit {
  Title = 'Usuarios';
  usuarios: any[] = [];
  roles: any[] = [];
  contratos: any[] = [];
  modoEdicion: boolean = false;

  nuevoUsuario = {
    nombre: '',
    numero_documento: '',
    correo: '',
    contrasena: '',
    rol_id: '',
    contrato_id: ''
  };

  usuarioEditando: any = null;

  constructor(
    private usuarioService: UsuarioService,
    private rolService: RolService,
    private contratoService: ContratoService,
    private titleService: Title
  ) { this.titleService.setTitle(this.Title); }

  ngOnInit(): void {
    this.cargarUsuarios();
    this.cargarRoles();
    this.cargarContratos();
  }

  cargarUsuarios() {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (data) =>{
        this.usuarios = data
      },
      error: err => alert('Error al cargar usuarios')
    });
  }

  cargarRoles() {
    this.rolService.obtenerRoles().subscribe({
      next: data => this.roles = data,
      error: err => alert('Error al cargar roles')
    });
  }

  cargarContratos() {
    this.contratoService.obtenerContratos().subscribe({
      next: data => this.contratos = data,
      error: err => alert('Error al cargar contratos')
    });
  }

  registrarUsuario() {
    if (
      this.nuevoUsuario.nombre &&
      this.nuevoUsuario.numero_documento &&
      this.nuevoUsuario.correo &&
      (this.nuevoUsuario.contrasena || this.usuarioEditando) &&
      this.nuevoUsuario.rol_id &&
      this.nuevoUsuario.contrato_id
    ) {
      const datos = {
        ...this.nuevoUsuario,
        contrasena: this.nuevoUsuario.contrasena || undefined
      };

      const servicio = this.usuarioEditando
        ? this.usuarioService.editarUsuario(this.usuarioEditando.id_usuario, datos)
        : this.usuarioService.registrarUsuario(datos);

      servicio.subscribe({
        next: () => {
          Swal.fire({
            title: "Usuario registrado",
            icon: "success",
            draggable: true
          });
          this.resetFormulario();
          this.cargarUsuarios();
        },
        error: err => {
          Swal.fire({
            title: "Documento o gmail ya registrados",
            icon: "error",
            draggable: true
          });
        }
      });
    } else {
      Swal.fire({
        title: "Todos los campos obligatorios",
        icon: "error",
        draggable: true
      });
    }
  }

editarUsuario(usuario: any) {
  this.nuevoUsuario = {
    nombre: usuario.nombre,
    numero_documento: usuario.numero_documento,
    correo: usuario.correo,
    contrasena: '',
    rol_id: usuario.rol_id,
    contrato_id: usuario.contrato_id
  };
  this.usuarioEditando = usuario;
  this.modoEdicion = true;
}


actualizarUsuario() {
  if (
    this.nuevoUsuario.nombre &&
    this.nuevoUsuario.numero_documento &&
    this.nuevoUsuario.correo &&
    this.nuevoUsuario.rol_id &&
    this.nuevoUsuario.contrato_id &&
    this.usuarioEditando
  ) {
    const datos = {
      ...this.nuevoUsuario,
      contrasena: this.nuevoUsuario.contrasena || undefined
    };

    this.usuarioService.editarUsuario(this.usuarioEditando.id_usuario, datos).subscribe({
      next: () => {
        Swal.fire({
            title: "Usuario Actualizado",
            icon: "success"
          });
        this.resetFormulario();
        this.cargarUsuarios();
        this.modoEdicion = false;
      },
      error: err => {
        Swal.fire({
          title: "Usuario no actualizado",
          icon: "error"
        });
      }
    });
  } else {
    Swal.fire({
      title: "Todos los campos obligatorios",
      icon: "error"
    });
  }
}

guardarUsuario() {
  if (this.modoEdicion) {
    this.actualizarUsuario();
  } else {
    this.registrarUsuario();
  }
}

  cancelarEdicion() {
    this.resetFormulario();
  }

inhabilitarUsuario(id: number) {
Swal.fire({
    title: "¿Quieres inhabilitar este usuario? :0",
    icon: "warning",
    showCancelButton: true,
    draggable: true
  }).then((result) =>{
      if (result.isConfirmed) {
        this.usuarioService.inhabilitarUsuario(id).subscribe({
          next: () => {
            Swal.fire({
              title: "Usuario inhabilitado",
              icon: "success"
            })
            this.cargarUsuarios();
          },
          error: err => {
            Swal.fire({
              title: "No se pudo inhabilitar el usuario",
              icon: "error"
            })
          }
        });
      }

    })
}

habilitarUsuario(id: number) {
Swal.fire({
    title: "¿Quieres habilitar este usuario?",
    icon: "warning",
    showCancelButton: true,
    draggable: true
  }).then((result) =>{
      if (result.isConfirmed) {
        this.usuarioService.habilitarUsuario(id).subscribe({
          next: () => {
            Swal.fire({
              title: "Usuario habilitado :)",
              icon: "success"
            })
            this.cargarUsuarios();
          },
          error: err => {
            Swal.fire({
              title: "No se pudo habilitar el usuario",
              icon: "error"
            })
          }
        });
      }

    })
}

resetFormulario() {
  this.nuevoUsuario = {
    nombre: '',
    numero_documento: '',
    correo: '',
    contrasena: '',
    rol_id: '',
    contrato_id: ''
  };
  this.usuarioEditando = null;
}

}
