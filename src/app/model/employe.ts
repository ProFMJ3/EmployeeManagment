import { Poste } from "./poste";

export interface Employe{

  id?:number;
  matricule : string;
  nom : string;
  prenom : string;
  email: string;
  telephone: string;
  adresse:string;
  dateEmbauche:string;
  salaire:number;
  poste?:Poste | null;
  statut:string;
 

}




export interface EmployeCreate{

  id?:number;
  matricule : string;
  nom : string;
  prenom : string;
  email: string;
  telephone: string;
  adresse:string;
  dateEmbauche:string;
  salaire:number;
  posteId: number;
  statut:string;
 

}