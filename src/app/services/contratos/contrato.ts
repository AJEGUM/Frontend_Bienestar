import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContratoService {
  private API_URL = 'http://localhost:3000/api/contratos';

  constructor(private http: HttpClient) {}

  obtenerContratos(): Observable<any[]> {
    return this.http.get<any[]>(this.API_URL);
  }
}
