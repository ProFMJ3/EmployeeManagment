import { Employe } from "./employe";

export interface Salaire{
  id?:number;
  mois:string;
  annee:number;
  montant:number;
  datePaiement :string;
  employee:Employe;

}

export interface SalaireCreate{
  id?:number;
  mois:string;
  annee:number;
  montant:number;
  datePaiement :string;
  employeeId:number;

}