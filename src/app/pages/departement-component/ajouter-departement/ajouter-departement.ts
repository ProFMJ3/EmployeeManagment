import { DepartementService } from './../../../services/departement-service';
import { Component, Output, EventEmitter } from '@angular/core';
import {Router} from '@angular/router';
import { Departement } from '../../../model/departement';



@Component({
  selector: 'app-ajouter-departement',
  standalone: false,
  templateUrl: './ajouter-departement.html',
  styleUrl: './ajouter-departement.scss',
})

export class AjouterDepartement {

  isSubmit= false;
  messageErreur = '';
  departement ={
    nom:'',
    description :''
  } ;
  @Output() departementSoumit : EventEmitter<Departement>= new EventEmitter();
  

  constructor(private departementService : DepartementService, private router: Router ) {
  }


  ajouterDepartement():void{
    if(!this.departement.nom ||!this.departement.description){
      this.messageErreur ='Remplissez tous les champs';

      return;
    }
    this.isSubmit =true;
    this.messageErreur ='';

    this.departementService.ajouterDepartement(this.departement).subscribe(
      {
        next: (data) =>{

          //this.router.navigate(['liste-departements']);
          this.departementSoumit.emit(this.departement);
          this.isSubmit=false;
          

        },
        error: (error)=>{
          this.isSubmit=false;
          this.messageErreur = 'une erreur est survenu lors de l\'ajout du departement';
          console.log(error)
        }
      })

  }

}
