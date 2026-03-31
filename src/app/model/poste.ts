import { Departement } from "./departement";

export interface Poste{

    id?:number;
    libelle:string;
    description:string;
    departement :Departement;
    

}

export interface PosteCreation{

    id?:number;
    libelle:string;
    description:string;
    departementId :number;
    

}