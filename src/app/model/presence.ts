import { Employe } from "./employe";

export type PresenceStatut = 'PRESENT' | 'ABSENT' | 'RETARD' | 'CONGE';

export interface Presence {
  id?: number;
  date: string;
  heureArrivee?: string;   // format "HH:mm"
  heureDepart?: string;    // format "HH:mm"
  statut: PresenceStatut;
  employee: Employe;
}

export interface PresenceCreate {
  id?: number;
  date: string;
  heureArrivee?: string;
  heureDepart?: string;
  statut: PresenceStatut;
  employeeId: number;
}

export const PRESENCE_STATUT_LABELS: Record<PresenceStatut, string> = {
  PRESENT: 'Présent',
  ABSENT:  'Absent',
  RETARD:  'Retard',
  CONGE:   'Congé',
};