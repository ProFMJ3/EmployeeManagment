import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Contrat, ContratCreate } from '../model/contrat';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContratService {


    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:8484/api/contrats';
    private headers = new HttpHeaders({'Content-Type': 'application/json',});
  
  
    getContrats(): Observable<Contrat[]> {
      return this.http.get<Contrat[]>(this.apiUrl);
    }
  
    ajouterContrat(contrat: ContratCreate): Observable<Contrat>{
      return this.http.post<Contrat>(this.apiUrl, contrat, {headers:this.headers});
    }
  
    
    getContratById(id: number): Observable<any> {
      return this.http.get<Contrat>(this.apiUrl + '/' + id);
    }
  
  
    updateContrat(id: number, contrat: ContratCreate): Observable<any> {
      return this.http.put<ContratCreate>(this.apiUrl + '/' + id, contrat);
    }
  
    deleteContrat(id: number): Observable<any> {
      return this.http.delete<Contrat>(this.apiUrl + '/' + id);
    }
    
  
}
