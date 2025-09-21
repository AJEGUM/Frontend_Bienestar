import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FormularioService {

  private apiUrl = 'http://localhost:3000/api/formularios'
  private apiUrl2 = 'http://localhost:3000/api/citas'

  constructor(private http: HttpClient){}

  obtenerFormulariosAprendices(): Observable<any>{
    return this.http.get(`${this.apiUrl}/formulariosAprendices`)
  }

  obtenerFormulariosInstructor(): Observable<any>{
    return this.http.get(`${this.apiUrl}/formulariosInstructores`)
  }
  
  obtenerFormulariosComite(): Observable<any>{
    return this.http.get(`${this.apiUrl}/formulariosComite`)
  }

  registrarFormulario(formulario: any): Observable<any>{
    return this.http.post(`${this.apiUrl}/registrar`, formulario)
  }

  guardarCita(cita: any){
    return this.http.post(`${this.apiUrl2}/registrarCita`, cita)
  }
  
}
