import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { Poste, PosteCreation } from '../../model/poste';


@Component({
  selector: 'app-poste-component',
  standalone: false,
  templateUrl: './poste-component.html',
  styleUrl: './poste-component.scss',
})
export class PosteComponent {

  showListePoste = true;
  postes: Poste[] = [];
  constructor(private cdr: ChangeDetectorRef, private ngZone: NgZone) {}
  

  afficherAjout():void {
    this.showListePoste=false;
     this.cdr.detectChanges();
  }

  afficherListe():void {
    this.showListePoste=true;
     this.cdr.detectChanges();
  }

  onPosteAjoute(poste:Poste): void{

    this.ngZone.run(() => {
      this.postes = [...this.postes, poste]; // nouveau tableau
      this.showListePoste = true;
      this.cdr.detectChanges();
    });
    
  }



  

}
