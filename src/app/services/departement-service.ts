import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';

import {catchError, Observable, Subject} from 'rxjs';
import {environment} from '../../environments/environment';
import { Departement } from '../model/departement';

@Injectable({
  providedIn: 'root',
})
export class DepartementService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8484/api/departements'; 
  private headers = new HttpHeaders({'Content-Type': 'application/json',});


  getDepartements(): Observable<Departement[]> {
    return this.http.get<Departement[]>(this.apiUrl);
  }

  ajouterDepartement(departement: Departement): Observable<Departement>{
    return this.http.post<Departement>(this.apiUrl, departement, {headers:this.headers});
  }

 
  getDepartementById(id: number): Observable<any> {
    return this.http.get<Departement>(this.apiUrl + '/' + id);
  }


  updateDepartement(id: number, departement: Departement): Observable<any> {
    return this.http.put<Departement>(this.apiUrl + '/' + id, departement);
  }

  deleteDepartement(id: number): Observable<any> {
    return this.http.delete<Departement>(this.apiUrl + '/' + id);
  }



}
