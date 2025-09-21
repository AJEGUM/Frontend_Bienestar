import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TipoDocumentos } from '../../../services/tipoDocumentos/tipo-documentos';
import { CommonModule } from '@angular/common';
import { RemisionService } from '../../../services/remisionesServices/remisiones-instru'; // 🔹 Service actualizado
import Swal from 'sweetalert2';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-remision-aprendiz',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './remitir-aprendiz.html',
  styleUrls: ['./remitir-aprendiz.css']
})
export class RemisionAprendizComponent implements OnInit {
  title = 'Remitir Aprendiz';
  remisionForm!: FormGroup;
  tiposDocumento: any[] = [];
  usuario: any;

  constructor(
    private fb: FormBuilder,
    private tiposDocumentosService: TipoDocumentos,
    private remisionService: RemisionService, // 🔹 Service general
    private titleService: Title
  ) {
    this.titleService.setTitle(this.title);
    this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  }

  ngOnInit() {
    this.cargarTiposDocumento();
    this.formulario();
  }

  cargarTiposDocumento() {
    this.tiposDocumentosService.obtenerTipoDocumentos().subscribe({
      next: (tipos) => {
        this.tiposDocumento = tipos;
      }
    });
  }

  formulario() {
    this.remisionForm = this.fb.group({
      tipo_usuario: [this.usuario.rol || ''],
      nombre: ['', Validators.required],
      tipo_documento_id: [null, Validators.required],
      numero_documento: ['', Validators.required],
      telefono: ['', Validators.required],
      correo: ['', Validators.required],
      tipo_cita_id: [1, Validators.required],

      // 🔹 Campos genéricos del remitente
      id_usuario_remitente: [this.usuario.id || null, Validators.required],
      correoRemitente: [this.usuario.correo || '', Validators.required],
      noCelularRemitente: [this.usuario.celular || '', Validators.required],
      origenReporte: ['', Validators.required],
      accionesRealizadas: ['', Validators.required],

      // Opcionales
      especialidad: [''],
      ficha: ['']
    });
  }

  enviarRemision() {
    if (this.remisionForm.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Formulario incompleto',
        text: 'Por favor completa todos los campos obligatorios.',
        confirmButtonText: 'Aceptar'
      });
      return;
    }

    this.remisionService.crearRemision(this.remisionForm.value).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Remisión creada',
          text: 'La remisión ha sido creada exitosamente.',
          confirmButtonText: 'Aceptar'
        });

        this.remisionForm.reset({
          tipo_usuario: this.usuario.rol || '',
          id_usuario_remitente: this.usuario.id || null,
          correoRemitente: this.usuario.correo || '',
          noCelularRemitente: this.usuario.celular || '',
          tipo_cita_id: 1
        });
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Campos incompletos o error al crear la remisión.',
          confirmButtonText: 'Aceptar'
        });
      }
    });
  }
}
