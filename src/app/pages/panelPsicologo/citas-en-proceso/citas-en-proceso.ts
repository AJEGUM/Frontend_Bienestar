import { Component, OnInit } from '@angular/core';
import { CitasAsignadas } from '../../../services/citasAsignadas/citas-asignadas';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-citas-en-proceso',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './citas-en-proceso.html',
  styleUrl: './citas-en-proceso.css'
})
export class CitasEnProceso implements OnInit{
  Title = 'Citas en proceso';
  id_cita: number = 0
  dia: string = ''
  hora: string = ''
  modalidad: number = 0
  justificacion: string = ''
  citas: any[] = []
  citaSeleccionada: any = null;
  modal: string | null = null;
  horasDisponbles: string[] = []
  fechaActual: string = new Date().toISOString().split('T')[0]; // Se encarga de tener la fecha actualizada
  citaData: any = {};

  reporteForm = new FormGroup({
    nivel: new FormControl('', Validators.required),
    edad: new FormControl(null),
    escolaridad: new FormControl(''),
    estado_civil: new FormControl(''),
    direccion_domicilio: new FormControl(''),
    barrio: new FormControl(''),
    ciudad_domicilio: new FormControl(''),
    telefono_emergencia: new FormControl(''),
    parentesco: new FormControl(''),
    familiograma: new FormControl(''),
    concepto_recomendaciones: new FormControl(''),
    mensaje: new FormControl('')
  });
  
  constructor(private citasAsignadas: CitasAsignadas, private titleServices: Title){
    this.titleServices.setTitle(this.Title);
  }

  ngOnInit(): void {
    this.obtenerCitasEnProceso()
  }
  
  obtenerCitasEnProceso(){
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    const idPsicologo = usuario.id;
    this.citasAsignadas.obtenerCitasEnProceso(idPsicologo).subscribe(data => {
    this.citas = data})
  }

  fechaSeleccionada(dia: string){ 
    if (!dia) return;
    this.citasAsignadas.obtenerHorasDisponibles(dia).subscribe({ // Se llama el servicio para hacer una peticion http GET y el subscribe se usa para esperar la respuesta del servidor (porque es asincronico)
      next: (horas) =>{
        this.horasDisponbles = horas
      },
      error(error){
        Swal.fire({
          title: 'No se pudieron cargar las horas',
          text: 'Por favor intenta nuevamente más tarde.',
          icon: 'error',
          confirmButtonText: 'Entendido'
        });
      }
    })
  }

  onFechaChange(event: Event) { // Esta funcion se ejecuta cuando el input type="date" cambia de valor dispara un evento tipo event
    const input = event.target as HTMLInputElement; // El HTMLInputElement para decirle al TS "Esto es un input y tiene un .value"
    if (!input || !input.value) return; // Si no se a seleccionado nada, no retorna nada para evitar errores
    this.dia = input.value; // Asigna el valor del input a la variable dia

    this.citasAsignadas.obtenerHorasDisponibles(this.dia).subscribe({
      next: (horas) => {
        this.horasDisponbles = horas; // Asigna las horas disponibles a la variable horasDisponbles
        this.hora = ''; // Resetea la hora seleccionada
        this.modalidad = 0; // Resetea la modalidad seleccionada
      },
      error: (error) => {
        Swal.fire({
          title: 'Error', 
          text: 'No se pudieron cargar las horas disponibles. Inténtalo de nuevo.',
          icon: 'error'
        });
        this.horasDisponbles = []; // Resetea las horas disponibles en caso de error
      }
    })

    this.fechaSeleccionada(input.value); // Llama a otra funcion para pasarle el valor del input en este caso la fecha que eligio el usuario
  }

  reprogramarCita() {
    if (!this.id_cita || !this.dia || !this.hora || !this.modalidad) {
      Swal.fire({
        title: 'Error',
        text: 'Por favor, completa todos los campos.',
        icon: 'error'
      });
      return;
    }

    const data = {
      id_cita: this.id_cita,
      dia: this.dia,
      hora: this.hora,
      modalidad: this.modalidad,
      justificacion: this.justificacion
    };

    this.citasAsignadas.reprogramarCita(data).subscribe({
      next: (response) => {
        Swal.fire({
          title: 'Éxito',
          text: 'Cita reprogramada correctamente.',
          icon: 'success'
        });
        this.obtenerCitasEnProceso();
        this.cerrarModal(false); // Cierra el modal sin confirmar
      },
      error: (error) => {
        Swal.fire({
          title: 'Error',
          text: 'No se pudo reprogramar la cita. Inténtalo de nuevo.',
          icon: 'error'
        });
      }
    });
  }

abrirModalReprogramar(cita: any) {
  this.modal = 'reprogramar';
  this.id_cita = cita.id_cita;
  this.dia = '';
  this.hora = '';
  this.modalidad = 0;
  this.justificacion = '';
  this.horasDisponbles = [];
}

abrirModal(cita: any) {
  this.modal = 'concluir';        
  this.citaSeleccionada = { id_cita: cita.id_cita }; // id_cita siempre presente
  this.reporteForm.reset(); // Esto limpia todos los campos

  this.citasAsignadas.verModalReporteCita(cita.id_cita).subscribe({
    next: (res) => {
      this.citaSeleccionada = { ...res, id_cita: cita.id_cita }; 
    },
    error: (err) => {
      Swal.fire({
        title: 'No se pudieron cargar la cita',
        text: 'Por favor intenta nuevamente más tarde.',
        icon: 'error',
        confirmButtonText: 'Entendido'
      });
    }
  });
}

cerrarModal(confirmar = true) {
  if (!confirmar) {           // cierre forzado, sin SweetAlert
    this.modal = null;
    return;
  }

  Swal.fire({
    title: '¿Estas seguro?',
    text: 'Se perderán todos los datos',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, cerrar',
    cancelButtonText: 'No cerrar'
  }).then((result) => {
    if (result.isConfirmed) {
      this.modal = null;
    }
  });
}

concluirCita() {
  if (!this.citaSeleccionada) {
    Swal.fire({
      title: 'Error',
      text: 'No hay cita seleccionada',
      icon: 'error',
      confirmButtonColor: '#d33',
      customClass: { container: 'swal2-zindex-fix' }
    });
    return;
  }

  Swal.fire({
    title: '¿Concluir cita?',
    text: 'Se guardará el reporte psicológico.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, guardar',
    cancelButtonText: 'Cancelar',
    reverseButtons: true,
    customClass: { container: 'swal2-zindex-fix' }
  }).then((result) => {
    if (result.isConfirmed) {
      const payload = {
        id_cita: this.citaSeleccionada.id_cita,
        ...this.reporteForm.value
      };

      this.citasAsignadas.guardarReportePsicologico(payload).subscribe({
        next: () => {
          this.modal = null; // cierra modal antes del Swal
          Swal.fire({
            title: 'Éxito',
            text: 'Reporte guardado correctamente',
            icon: 'success',
            confirmButtonColor: '#3085d6',
            customClass: { container: 'swal2-zindex-fix' }
          });
          this.obtenerCitasEnProceso();
        },
        error: (err) => {
          Swal.fire({
            title: 'Error',
            text: 'No se pudo guardar el reporte',
            icon: 'error',
            confirmButtonColor: '#d33',
            customClass: { container: 'swal2-zindex-fix' }
          });
        }
      });
    }
  });
}

cancelarConcluirCita() {
  Swal.fire({
    title: '¿Cancelar la acción?',
    text: 'Los cambios no se guardarán.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Sí, cancelar',
    cancelButtonText: 'Volver',
    reverseButtons: true,
    customClass: { container: 'swal2-zindex-fix' }
  }).then((result) => {
    if (result.isConfirmed) {
      this.modal = null; // aquí cierras el modal de concluir cita
    }
  });
}


formatearHora(hora24: string): string {
  const [hora, minutos] = hora24.split(':');
  const h = parseInt(hora, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hora12 = h % 12 || 12;
  return `${hora12}:${minutos} ${ampm}`;
}

}
