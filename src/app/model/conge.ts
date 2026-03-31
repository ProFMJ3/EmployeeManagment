import { Employe } from "./employe";

export type TypeConge = 'ANNUEL' | 'MALADIE' | 'MATERNITE' | 'PATERNITE' | 'SANS_SOLDE';
export type CongeStatut = 'EN_ATTENTE' | 'EN_COURS' | 'ACCEPTE' | 'REFUSE';

export interface Conge {
  id?: number;
  dateDebut: string;
  dateFin: string;
  type: TypeConge;
  statut: CongeStatut;
  employee: Employe;
}

export interface CongeCreate {
  id?: number;
  dateDebut: string;
  dateFin: string;
  type: TypeConge;
  statut: CongeStatut;
  employeeId: number;
}

export const TYPE_CONGE_LABELS: Record<TypeConge, string> = {
  ANNUEL:     'Congé annuel',
  MALADIE:    'Maladie',
  MATERNITE:  'Maternité',
  PATERNITE:  'Paternité',
  SANS_SOLDE: 'Sans solde',
};

export const CONGE_STATUT_LABELS: Record<CongeStatut, string> = {
  EN_ATTENTE: 'En attente',
  EN_COURS:   'En cours',
  ACCEPTE:    'Accepté',
  REFUSE:     'Refusé',
};