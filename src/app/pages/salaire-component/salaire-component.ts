import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { Salaire } from '../../model/salaire';

@Component({
  selector: 'app-salaire-component',
  standalone: false,
  templateUrl: './salaire-component.html',
  styleUrl: './salaire-component.scss',
})
export class SalaireComponent {

  showForm = false;
  isEditMode = false;
  salaires: Salaire[] = [];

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

  onSalaireAjoute(salaire: Salaire): void {
    this.ngZone.run(() => {
      this.salaires = [...this.salaires, salaire];
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }

  onSalaireModifie(salaire: Salaire): void {
    this.ngZone.run(() => {
      const index = this.salaires.findIndex(s => s.id === salaire.id);
      if (index !== -1) {
        this.salaires = [
          ...this.salaires.slice(0, index),
          salaire,
          ...this.salaires.slice(index + 1),
        ];
      }
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }
}