import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Employe, EmployeCreate} from '../model/employe';

@Injectable({
  providedIn: 'root',
})
export class EmployeService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8484/api/employees'; 
  private headers = new HttpHeaders({'Content-Type': 'application/json',});
  
  
  getEmployes(): Observable<Employe[]> {
    return this.http.get<Employe[]>(this.apiUrl);
  }

  ajouterEmploye(employe: EmployeCreate): Observable<EmployeCreate>{
    return this.http.post<EmployeCreate>(this.apiUrl, employe, {headers:this.headers});
  }

  updateEmploye(id: number, employe : EmployeCreate): Observable<any>{
    return this.http.put<EmployeCreate>(this.apiUrl +'/'+id, employe);
  }

  getEmployeById(id: number): Observable<any> {
      return this.http.get<Employe>(this.apiUrl + '/' + id);
    }

    deleteEmploye(id: number): Observable<any> {
    return this.http.delete<Employe>(this.apiUrl + '/' + id);
  }

}
