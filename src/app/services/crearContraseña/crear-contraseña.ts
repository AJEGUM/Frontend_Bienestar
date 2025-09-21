import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' 
})
export class CambiarContrasenaService {
  private apiUrl = 'http://localhost:3000/api/usuarios'; // Ajusta según tu backend

  constructor(private http: HttpClient) {}

  validarToken(token: string): Observable<any> {
    const params = new HttpParams().set('token', token);
    return this.http.get(`${this.apiUrl}/validar-token`, { params });
  }

  cambiarContrasena(token: string, nuevaContrasena: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/crear-contrasena`, {token, nuevaContrasena});
  }
}
