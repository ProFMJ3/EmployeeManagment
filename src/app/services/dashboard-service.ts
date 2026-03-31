import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Dashboard } from '../model/dashboard';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {


  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8484/api/dashboard';
  



 



  

  getDashboards(): Observable<Dashboard> {
    return this.http.get<Dashboard>(this.apiUrl);
  }
  
}
