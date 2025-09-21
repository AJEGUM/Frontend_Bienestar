import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginServices } from '../login/login';

export interface ReporteCita {
  id_cita: number;
  nombre_aprendiz: string;
  tipo_documento: string;
  identificacion: string;
  telefono_celular: string;
  correo_aprendiz: string;
  tipo_usuario: string;
  remitido_por: string | null;
  nombre_remitente: string | null;
  tipo_cita: string;
  fecha_solicitud: string;
}


@Injectable({
  providedIn: 'root'
})
export class CitasAsignadas {
  
  private apiUrl = 'http://localhost:3000/api/citasAsignadasPsicologos'

  constructor(private http: HttpClient, private loginService: LoginServices){}

  obtenerCitas(idPsicologo: number): Observable<any>{
    return this.http.get(`${this.apiUrl}/${idPsicologo}`)
  }

  obtenerCitasEnProceso(id_psicologo: number){
    return this.http.get<any[]>(`${this.apiUrl}/en-proceso/${id_psicologo}`)
  }

  obtenerHorasDisponibles(dia: string): Observable<any>{
    const usuario = this.loginService.obtenerUsuarioDesdeToken()

    if(!usuario || !usuario.id_usuario){
      throw new Error('No se pudo obtener el ID del psicologo desde el token')
    }

    const id_psicologo = usuario.id_usuario

    return this.http.get(`${this.apiUrl}/horasDisponibles`, {
      params: {dia, id_psicologo}
    })
  }

  obtenerModalides(): Observable<any>{
    return this.http.get(`${this.apiUrl}/modalidades?tabla=modalidades`)
  }

  asignarHorario(datos: any): Observable<any>{
    return this.http.post(`${this.apiUrl}/asignarHorario`, datos)
  }

  reprogramarCita(data: { id_cita: number; dia: string; hora: string; modalidad: number }): Observable<any> {
    return this.http.put(`${this.apiUrl}/citas/reprogramar`, data);
  }

  verModalReporteCita(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/citas/reporte/${id}`);
  }

  guardarReportePsicologico(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/citas/guardarReporte`, data);
  }

  obtenerCitasFinalizadas(id_psicologo: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/finalizadas/${id_psicologo}`);
  }

descargarReporteCita(id_cita: number): Observable<Blob> {
  return this.http.get(`${this.apiUrl}/citas/${id_cita}/remision/pdf`, {
    responseType: 'blob' // Muy importante para descargar archivos binarios
  });
}

}
