import { Component } from '@angular/core';
import { FormularioService } from '../../../../services/formularioPublico/formulario';
import { UsuarioService } from '../../../../services/usuarios/usuarios';
import { Title } from '@angular/platform-browser';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-citas-remitidas',
  imports: [CommonModule, FormsModule],
  templateUrl: './citas-remitidas.html',
  styleUrl: './citas-remitidas.css'
})
export class CitasRemitidas {

Title = 'Citas';
  formularios: any[] = []
  modal = false
  psicologos: any[] = []
  psicologoSeleccionado: string = ''
  formularioSeleccionado: number = 0
  modalDetalle = false
  citaSeleccionada: any = null

  constructor(private Formularios: FormularioService, private usuariosServices: UsuarioService, private titleServices: Title ){
    this.titleServices.setTitle(this.Title);
  }

  ngOnInit(): void {
    this.obtenerFormularios()
    this.obtenerPsicologos()
    
  }

  asignarCita(){
    if(!this.psicologoSeleccionado){
      alert('Selecciona un psicologo')
      return
    }

    const nuevaCita = {
      formulario_id: this.formularioSeleccionado,
      id_psicologo: this.psicologoSeleccionado,
      estado_id: 1
    }

    this.Formularios.guardarCita(nuevaCita).subscribe({
      next: res => {
        Swal.fire({
          title: "Cita Asignada",
          icon: "success",
          draggable: true
        });
        this.cerrarModal()
        this.obtenerFormularios()
      },
      error: err =>{
        Swal.fire({
          title: "No se pudo asignar",
          icon: "error",
          draggable: true
        });
      }
    })
  }

  obtenerFormularios(){
    this.Formularios.obtenerFormulariosInstructor().subscribe({
      next: data => {
        this.formularios = data
      },
      error: err => alert('Errror al cargar los formularios')
    })
  }

  obtenerPsicologos(){
    this.usuariosServices.obtenerPsicologos().subscribe({
      next: data => this.psicologos = data,
      error: err => alert('Psicologos no cargados')
    })
  }

  abrirModal(idFormulario: number){
    this.formularioSeleccionado = idFormulario
    this.modal = true
  }

  cerrarModal(){
    this.modal = false
  }

  abrirModalDetalle(formulario: any) {
  this.citaSeleccionada = formulario;
  this.modalDetalle = true;
}

cerrarModalDetalle() {
    this.modalDetalle = false;
    this.citaSeleccionada = null;
  }

}
