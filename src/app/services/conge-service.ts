import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conge, CongeCreate } from '../model/conge';


@Injectable({
  providedIn: 'root'
})
export class CongeService {

  private apiUrl = 'http://localhost:8484/api/conges';

  constructor(private http: HttpClient) {}

  getConges(): Observable<Conge[]> {
    return this.http.get<Conge[]>(this.apiUrl);
  }

  getCongeById(id: number): Observable<Conge> {
    return this.http.get<Conge>(`${this.apiUrl}/${id}`);
  }

  getCongesByEmployee(employeeId: number): Observable<Conge[]> {
    return this.http.get<Conge[]>(`${this.apiUrl}/employee/${employeeId}`);
  }

  ajouterConge(conge: CongeCreate): Observable<Conge> {
    return this.http.post<Conge>(this.apiUrl, conge);
  }

  updateConge(id: number, conge: CongeCreate): Observable<Conge> {
    return this.http.put<Conge>(`${this.apiUrl}/${id}`, conge);
  }

  deleteConge(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}