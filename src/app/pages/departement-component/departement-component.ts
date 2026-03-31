import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { Departement } from '../../model/departement';

@Component({
  selector: 'app-departement-component',
  standalone: false,
  templateUrl: './departement-component.html',
  styleUrl: './departement-component.scss',
})
export class DepartementComponent {

  showListeDepartement = true;
  departements: Departement[] = [];

  constructor(private cdr: ChangeDetectorRef, private ngZone: NgZone) {}

  afficherAjout(): void {
    this.showListeDepartement = false;
    this.cdr.detectChanges();
  }

  afficherListe(): void {
    this.showListeDepartement = true;
    this.cdr.detectChanges();
  }

  onDepartementAjoute(departement: Departement): void {
    this.ngZone.run(() => {
      this.departements = [...this.departements, departement]; // nouveau tableau
      this.showListeDepartement = true;
      this.cdr.detectChanges();
    });
  }
}