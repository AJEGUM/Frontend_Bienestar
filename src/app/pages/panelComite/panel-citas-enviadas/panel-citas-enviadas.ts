import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RemisionService } from '../../../services/remisionesServices/remisiones-instru';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-panel-citas-comite',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './panel-citas-enviadas.html',
  styleUrls: ['./panel-citas-enviadas.css']
})
export class PanelCitasEnviadas implements OnInit {
  title = 'Citas Comité';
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
    const idUsuario = usuario.id;

    if (usuario.rol === 'Comite') {
      this.cargarCitas(idUsuario);
    } else {
      Swal.fire({
        title: 'Acceso denegado',
        text: 'No eres miembro del comité.',
        icon: 'error',
        confirmButtonText: 'Entendido'
      });
    }
  }

  cargarCitas(id_comite: number): void {
    this.remisionService.obtenerCitasPorUsuario(id_comite).subscribe({
      next: (data) => {
        this.citas = data || [];
        this.ordenarCitas();
      },
      error: () => {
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
    if (estadoId === null) return 1;
    if (estadoId === 2) return 2;
    if (estadoId === 3) return 3;
    if (estadoId === 4) return 4;
    if (estadoId === 5) return 5;
    return 99;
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
