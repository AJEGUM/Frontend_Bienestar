import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TipoDocumentos {

  private apiUrl = 'http://localhost:3000/api/tipoDocumentos'; // Ruta que se conecta el backend con el frontend

  constructor(private http: HttpClient){}

  obtenerTipoDocumentos(): Observable<any>{
    return this.http.get(this.apiUrl)
  }
  
}
