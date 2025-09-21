import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RemisionService } from '../../../services/remisionesServices/remisiones-instru';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-panel-citas-enviadas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './panel-citas-enviadas.html',
  styleUrls: ['./panel-citas-enviadas.css']
})
export class PanelCitasEnviadas implements OnInit {
  title = 'Citas Enviadas';
  citas: any[] = [];
  
  modalAbierto = false;
  citaSeleccionada: any = null;

  constructor(
    private titleService: Title,
    private remisionService: RemisionService
  ) {
    this.titleService.setTitle(this.title);
  }

  ngOnInit(): void {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    const idInstructor = usuario.id;

    if (usuario.rol === 'Instructor') {
      this.cargarCitas(idInstructor);
    } else {
      alert('Acceso denegado. No eres instructor.');
    }
  }

  cargarCitas(id_instructor: number): void {
    this.remisionService.obtenerCitasPorUsuario(id_instructor).subscribe({
      next: (data) => {
        this.citas = data || [];
        this.ordenarCitas();
      },
      error: (err) => {
        Swal.fire({
          title: 'No se pudieron cargar las citas',
          text: 'Por favor intenta nuevamente más tarde.',
          icon: 'error',
          confirmButtonText: 'Entendido'
        });
      }
    });
  }

  ordenarCitas(): void {
    this.citas = [...this.citas].sort((a, b) =>
      this.Prioridad(a.estado_id) - this.Prioridad(b.estado_id)
    );
  }

  Prioridad(estadoId: number | null): number {
    if (estadoId === null) return 1; // Sin asignar primero
    if (estadoId === 3) return 2;    // Reprogramada segunda
    if (estadoId === 5) return 3;    // Cancelada tercera
    if (estadoId === 2) return 4;    // Asignada después
    if (estadoId === 4) return 5;    // Concluida última
    return 99;                       // Valor por defecto
  }

  abrirModal(cita: any) {
    this.citaSeleccionada = cita;
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.citaSeleccionada = null;
  }
}
