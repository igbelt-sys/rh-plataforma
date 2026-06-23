import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Curriculo } from '../../models/curriculo.model';

@Injectable({ providedIn: 'root' })
export class CurriculoService {
  private baseUrl = 'http://localhost:3000/curriculos';

  constructor(private http: HttpClient) {}

  getCurriculoByUsuarioId(usuarioId: number): Observable<Curriculo[]> {
    return this.http.get<Curriculo[]>(`${this.baseUrl}?usuarioId=${usuarioId}`);
  }

  getAll(): Observable<Curriculo[]> {
    return this.http.get<Curriculo[]>(this.baseUrl);
  }

  postCurriculo(curriculo: Curriculo): Observable<Curriculo> {
    return this.http.post<Curriculo>(this.baseUrl, curriculo);
  }

  putCurriculo(curriculo: Curriculo): Observable<Curriculo> {
    return this.http.put<Curriculo>(`${this.baseUrl}/${curriculo.id}`, curriculo);
  }

  deleteCurriculo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
