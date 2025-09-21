import { Component, OnInit } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { CitasAsignadas } from '../../../services/citasAsignadas/citas-asignadas';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './citasDePsicologo.html',
  styleUrls: ['./citasDePsicologo.css']
})
export class CitasDePsicologo implements OnInit {
  Title = 'Citas asignadas';
  citas: any[] = [];
  modal = false
  horasDisponbles: string[] = []
  modalidades: any[] = []
  idCitaSeleccionada: number = 0
  dia: string = '';
  hora: string = '';
  modalidad: number = 0;
  cargandoAsignacion: boolean = false
  fechaActual: string = new Date().toISOString().split('T')[0]; // Se encarga de tener la fecha actualizada

  constructor(private citasAsignadas: CitasAsignadas, private titleServices: Title) {
    this.titleServices.setTitle(this.Title);
  }

  ngOnInit(): void {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    const idPsicologo = usuario.id;

    if (usuario.rol === 'Psicologo') {
      this.obtenerCitasPsicologos(idPsicologo);
    } else {
      alert('Acceso denegado. No eres psicólogo.');
    }

    this.obtenerModalidades()
  }

  obtenerCitasPsicologos(idPsicologo: number) {
    this.citasAsignadas.obtenerCitas(idPsicologo).subscribe({
      next: (data) => {
        const citasSinAsignar = data.filter((cita: any) => !cita.dia && !cita.hora);
        this.citas = citasSinAsignar;
      }, 
      error: (err) => alert('Error al cargar los formularios')
    });
  }

  fechaSeleccionada(dia: string){ 
    if (!dia) return;
    this.citasAsignadas.obtenerHorasDisponibles(dia).subscribe({ // Se llama el servicio para hacer una peticion http GET y el subscribe se usa para esperar la respuesta del servidor (porque es asincronico)
      next: (horas) =>{
        this.horasDisponbles = horas
      },
      error(error){
        Swal.fire({
          title: 'No se pudo seleccionar la fecha',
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

    this.fechaSeleccionada(input.value); // Llama a otra funcion para pasarle el valor del input en este caso la fecha que eligio el usuario
  }

  obtenerModalidades(){
     this.citasAsignadas.obtenerModalides().subscribe({
      next: (data) => {
        this.modalidades = data;
      }, 
      error: (err) => alert('Error al cargar los formularios')
    });
  }

  guardarHorario(){
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}')

    if(!this.dia || !this.hora || !this.modalidad || !this.idCitaSeleccionada){
      alert("Faltan datos para guardar la cita")
      return
    }

    const datosAsignacion = {
      dia: this.dia,
      hora: this.hora,
      modalidad_id: this.modalidad,
      id_psicologo: usuario.id,
      id_cita: this.idCitaSeleccionada
    }

    this.cargandoAsignacion = true

    Swal.fire({
      title: 'Asignando horario...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });
    
    this.citasAsignadas.asignarHorario(datosAsignacion).subscribe({
      next: (res) => {
        this.cargandoAsignacion = false
        Swal.close()
        Swal.fire({
          title: "Horario asignado",
          icon: "success",
          draggable: true
        });
        this.cerraModal()
        this.obtenerCitasPsicologos(usuario.id) // Recarga las citas
      },
      error: (error) =>{
        Swal.fire({
          title: "Horario NO asignado",
          icon: "error",
          draggable: true
        });
      }
    })
  }

  abrirModal(idCita: number){
    this.idCitaSeleccionada = idCita
    this.modal = true
    this.dia = ''; // o null
    this.hora = '';
    this.obtenerModalidades()
  }

  formatearHora(hora24: string): string {
  const [hora, minutos] = hora24.split(':');
  const h = parseInt(hora, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hora12 = h % 12 || 12;
  return `${hora12}:${minutos} ${ampm}`;
}




  cerraModal(){
    this.modal = false
    this.limpiarModal()
  }

  limpiarModal(){
    this.horasDisponbles = []
    this.modalidades = []
  }


}
