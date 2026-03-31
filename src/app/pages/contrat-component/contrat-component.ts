import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { Contrat } from '../../model/contrat';

@Component({
  selector: 'app-contrat-component',
  standalone: false,
  templateUrl: './contrat-component.html',
  styleUrl: './contrat-component.scss',
})
export class ContratComponent {

  showForm = false;
  isEditMode = false;
  contrats: Contrat[] = [];

  constructor(private cdr: ChangeDetectorRef, private ngZone: NgZone) {}

  afficherAjout(): void {
    this.isEditMode = false;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  afficherListe(): void {
    this.showForm = false;
    this.cdr.detectChanges();
  }

  onContratAjoute(contrat: Contrat): void {
    this.ngZone.run(() => {
      this.contrats = [...this.contrats, contrat];
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }

  onContratModifie(contrat: Contrat): void {
    this.ngZone.run(() => {
      const index = this.contrats.findIndex(c => c.id === contrat.id);
      if (index !== -1) {
        this.contrats = [
          ...this.contrats.slice(0, index),
          contrat,
          ...this.contrats.slice(index + 1),
        ];
      }
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }
}