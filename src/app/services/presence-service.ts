import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Presence, PresenceCreate } from '../model/presence';

@Injectable({
  providedIn: 'root'
})
export class PresenceService {

  private apiUrl = 'http://localhost:8484/api/presences';

  constructor(private http: HttpClient) {}

  getPresences(): Observable<Presence[]> {
    return this.http.get<Presence[]>(this.apiUrl);
  }

  getPresenceById(id: number): Observable<Presence> {
    return this.http.get<Presence>(`${this.apiUrl}/${id}`);
  }

  getPresencesByEmployee(employeeId: number): Observable<Presence[]> {
    return this.http.get<Presence[]>(`${this.apiUrl}/employee/${employeeId}`);
  }

  getPresencesByDate(date: string): Observable<Presence[]> {
    return this.http.get<Presence[]>(`${this.apiUrl}/date/${date}`);
  }

  ajouterPresence(presence: PresenceCreate): Observable<Presence> {
    return this.http.post<Presence>(this.apiUrl, presence);
  }

  updatePresence(id: number, presence: PresenceCreate): Observable<Presence> {
    return this.http.put<Presence>(`${this.apiUrl}/${id}`, presence);
  }

  deletePresence(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}