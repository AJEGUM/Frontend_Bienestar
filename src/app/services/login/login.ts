import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginServices {

  private readonly TOKEN_KEY = 'token';
  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient, private router: Router){}

  login(credenciales: {correo: string, contrasena: string}){
  return this.http.post<{ token: string }>(`${this.apiUrl}/login`, credenciales);
}


  // Guarda el token para que cuando el usuario recargue la pagina no tenga que volver a iniciar sesion
  guardarToken(token: string): void{
    localStorage.setItem('token', token)
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  cerrarSesion(): void {
    localStorage.removeItem('token');
  }

  // Revisa si el token aun sigue vigente
  estaAutenticado(): boolean {
    const token = this.obtenerToken();
    if (!token) return false;

    const datos = this.decodeToken(token);
    if (!datos) return false;

    const ahora = Math.floor(Date.now() / 1000);
    return datos.exp > ahora;
  }

  // Decodifica el token para extraer datos importantes del usuario logueado
  decodeToken(token: string): any {
    try {
      const payload = token.split('.')[1];
      const decoded = atob(payload);
      return JSON.parse(decoded);
    } catch (e) {
      return null;
    }
  }

  obtenerUsuarioDesdeToken(): any | null {
    const token = this.obtenerToken();
    return token ? this.decodeToken(token) : null;
  }

  obtenerRol(): string | null {
      const usuario = this.obtenerUsuarioDesdeToken();
      return usuario?.rol || null;
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    this.router.navigate(['/login']);
  }
  
}
