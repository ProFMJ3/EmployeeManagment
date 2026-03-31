import { inject, Injectable } from '@angular/core';
import { Salaire, SalaireCreate } from '../model/salaire';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SalaireService {


  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8484/api/salaires';
  private headers = new HttpHeaders({'Content-Type': 'application/json',});

  
  

  getSalaires(): Observable<Salaire[]> {
    return this.http.get<Salaire[]>(this.apiUrl);
  }

  ajouterSalaire(salaire: SalaireCreate): Observable<Salaire>{
    return this.http.post<Salaire>(this.apiUrl, salaire, {headers:this.headers});
  }

  
  getSalaireById(id: number): Observable<any> {
    return this.http.get<Salaire>(this.apiUrl + '/' + id);
  }


  updateSalaire(id: number, Salaire: SalaireCreate): Observable<any> {
    return this.http.put<Salaire>(this.apiUrl + '/' + id, Salaire);
  }

  deleteSalaire(id: number): Observable<any> {
    return this.http.delete<Salaire>(this.apiUrl + '/' + id);
  }
  
  
}
