import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormularioService } from '../../../services/formularioPublico/formulario';
import { TipoDocumentos } from '../../../services/tipoDocumentos/tipo-documentos';
import Swal from 'sweetalert2';
import { RouterModule } from '@angular/router';
import { core } from '@angular/compiler';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario implements OnInit{
  title = 'Formulario de Registro';
  tipos: any[] = []
  mostrarModal = false;

nuevoFormulario = {
  tipo_usuario: 'aprendiz',
  nombre: '',
  tipo_documento_id: '',
  numero_documento: '',
  telefono: '',
  correo: '',
  tipo_cita_id: 2,
  terminos: ''
}

constructor(
  private formulario: FormularioService,
  private tipoDocumentos: TipoDocumentos,
  private titleService: Title
){this.titleService.setTitle(this.title);}

ngOnInit(): void {
  this.cargarTiposDocumentos()
}


registrarFormulario(terminos: any) {
  if (!terminos.valid) {
    Swal.fire({
      title: "Debes aceptar los términos y condiciones",
      icon: "error",
      draggable: true
    });
    return;
  }

  if (
    this.nuevoFormulario.nombre &&
    this.nuevoFormulario.tipo_documento_id &&
    this.nuevoFormulario.numero_documento &&
    this.nuevoFormulario.telefono &&
    this.nuevoFormulario.correo
  ) {
    this.formulario.registrarFormulario(this.nuevoFormulario).subscribe({
      next: (res) => {
        Swal.fire({
          title: res.mensaje,
          icon: "success",
          draggable: true
        });
        this.resetFormulario();
      },
      error: (err) => {
        Swal.fire({
          title: 'Cita registrada, pero no se envió el correo',
          icon: "warning"
        });
        this.resetFormulario();
      }
    });
  } else {
    Swal.fire({
      title: "Llena todos los campos",
      icon: "error",
      draggable: true
    });
  }
}

cargarTiposDocumentos(){
  this.tipoDocumentos.obtenerTipoDocumentos().subscribe({
    next: data => this.tipos = data,
    error: err => alert('Errror al cargar los tipos de identificaciones')
  });
}

resetFormulario() {
  this.nuevoFormulario = {
    tipo_usuario: 'aprendiz',
    nombre: '',
    tipo_documento_id: '',
    numero_documento: '',
    telefono: '',
    correo: '',
    tipo_cita_id: 2,
    terminos: ''
  };
}

abrirModal(event: Event) {
  event.preventDefault();
  this.mostrarModal = true;
}

cerrarModal() {
  this.mostrarModal = false;
}

soloLetras(event: KeyboardEvent) {
  const charCode = event.key.charCodeAt(0);
  const esLetra = /[A-Za-zÁÉÍÓÚáéíóúÑñ\s]/.test(event.key);
  if (!esLetra) {
    event.preventDefault(); // bloquea la tecla
  }
}
}
