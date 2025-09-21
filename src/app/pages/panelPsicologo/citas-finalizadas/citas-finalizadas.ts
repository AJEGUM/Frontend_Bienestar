import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CitasAsignadas } from '../../../services/citasAsignadas/citas-asignadas';
import { CommonModule } from '@angular/common';
import { saveAs } from 'file-saver'
import Swal from 'sweetalert2';

@Component({
  selector: 'app-citas-finalizadas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './citas-finalizadas.html',
  styleUrl: './citas-finalizadas.css'
})
export class CitasFinalizadas implements OnInit {
  title = 'Citas finalizadas';
  citas: any[] = [];
  idPsicologo!: number;

  constructor(private titleService: Title, private citasAsignadas: CitasAsignadas) {
    this.titleService.setTitle(this.title);
  }

  ngOnInit(): void {
    const usuario = this.citasAsignadas['loginService'].obtenerUsuarioDesdeToken();
    if (usuario && usuario.id_usuario) {
      this.idPsicologo = usuario.id_usuario;
      this.cargarCitasFinalizadas();
    } else {
      Swal.fire({
        title: 'No se pudo obtener el id del psicologo',
        text: 'Por favor intenta nuevamente más tarde.',
        icon: 'error',
        confirmButtonText: 'Entendido'
      });
    }
  }

cargarCitasFinalizadas(): void {
this.citasAsignadas.obtenerCitasFinalizadas(this.idPsicologo)
  .subscribe({
    next: (data) => {
      this.citas = data;
    },
    error: (err) => {
      Swal.fire({
        title: 'No se pudieron cargar las citas finalizadas',
        text: 'Por favor intenta nuevamente más tarde.',
        icon: 'error',
        confirmButtonText: 'Entendido'
      });
    }
  });
}

descargarReporte(cita: any) {
  this.citasAsignadas.descargarReporteCita(cita.id_cita)
    .subscribe((blob: Blob) => {
      const nombre = cita?.paciente 
        ? cita.paciente.replace(/ /g, '_') 
        : 'sin_nombre';
      const fecha = cita?.dia 
        ? cita.dia.replace(/ /g, '_') 
        : 'sin_fecha';

      const fileName = `reporte_${nombre}_${fecha}.pdf`;
      saveAs(blob, fileName);
    });
}

}
