import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { OnInit } from '@angular/core';
import { LoginServices } from '../../services/login/login';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css'
})

export class Sidebar implements OnInit {

  rol: string = '';
  nombre: string = ''
  sidebarAbierto = false;

  constructor(private router: Router, private login: LoginServices){}
  

ngOnInit() {
  const usuarioGuardado = localStorage.getItem('usuario');
  if (usuarioGuardado) {
    const usuario = JSON.parse(usuarioGuardado);
    this.rol = usuario.rol;
    this.nombre = usuario.nombre;
  }
}


  cerrarSesion() {
    Swal.fire({
      title: '¿Cerrar sesión?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.login.logout()
      }
    });
  }

  barraLateral() {
  this.sidebarAbierto = !this.sidebarAbierto;
}
}
