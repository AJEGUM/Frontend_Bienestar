import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Remision {
  tipo_usuario: string;
  nombre: string;
  tipo_documento_id: number;
  numero_documento: string;
  telefono: string;
  correo: string;
  tipo_cita_id: number;

  id_usuario_remitente: number;
  correoRemitente: string;
  noCelularRemitente: string;
  origenReporte: string;
  accionesRealizadas: string;

  especialidad?: string;
  ficha?: number;
}

@Injectable({
  providedIn: 'root'
})
export class RemisionService {
  private apiUrlBase = 'http://localhost:3000/api/remisiones';

  constructor(private http: HttpClient) {}

  // POST: Crear remisión
  crearRemision(remision: Remision): Observable<any> {
    return this.http.post<any>(`${this.apiUrlBase}/remision-completa`, remision);
  }

  // GET: Obtener citas por usuario remitente (puede ser instructor, comité, etc.)
  obtenerCitasPorUsuario(id_usuario: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrlBase}/citas-remitente/${id_usuario}`);
  }
}
