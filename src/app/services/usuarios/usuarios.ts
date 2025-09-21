import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private apiUrl = 'http://localhost:3000/api/usuarios'; // Ruta que se conecta el backend con el frontend

  constructor(private http: HttpClient) {}

  // Solicitudes al backend con la ruta (url)
  obtenerUsuarios(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  registrarUsuario(usuario: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/registrar`, usuario);
  }

  inhabilitarUsuario(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/inhabilitar/${id}`, {});
  }

  habilitarUsuario(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/habilitar/${id}`, {});
  }

  // (Opcional) Editar usuario (PUT o PATCH)
  editarUsuario(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/editar/${id}`, data);
  }

  obtenerPsicologos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/psicologos`);
  }

}
