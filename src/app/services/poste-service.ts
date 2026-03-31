import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { Poste, PosteCreation } from '../model/poste';

@Injectable({
  providedIn: 'root',
})
export class PosteService {
  


  
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8484/api/postes';
  private headers = new HttpHeaders({'Content-Type': 'application/json',});
 
  

  getpostes(): Observable<Poste[]> {
    return this.http.get<Poste[]>(this.apiUrl);
  }

  ajouterPoste(poste: PosteCreation): Observable<Poste>{
    return this.http.post<Poste>(this.apiUrl, poste, {headers:this.headers});
  }

  
  getPosteById(id: number): Observable<any> {
    return this.http.get<Poste>(this.apiUrl + '/' + id);
  }


  updatePoste(id: number, poste: PosteCreation): Observable<any> {
    return this.http.put<Poste>(this.apiUrl + '/' + id, poste);
  }

  deletePoste(id: number): Observable<any> {
    return this.http.delete<Poste>(this.apiUrl + '/' + id);
  }
  
}
