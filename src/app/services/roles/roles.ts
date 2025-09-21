import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RolService {
  private API_URL = 'http://localhost:3000/api/roles';

  constructor(private http: HttpClient) {}

  obtenerRoles(): Observable<any[]> {
    return this.http.get<any[]>(this.API_URL);
  }
}
