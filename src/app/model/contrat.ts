import { Employe } from "./employe";

export interface Contrat{
  id?:number;
  typeContrat:string;
  dateDebut:string;
  dateFin:string;
  salaireMensuel?:number;
  commentaires?:Text;
  employee:Employe;


}

export interface ContratCreate{
  id?:number;
  typeContrat:string;
  dateDebut:string;
  dateFin:string;
  salaireMensuel?:number;
  commentaires?:string;
  employeeId:number;


}