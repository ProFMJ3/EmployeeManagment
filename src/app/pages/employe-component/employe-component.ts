import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { Employe } from '../../model/employe';

@Component({
  selector: 'app-employe-component',
  standalone: false,
  templateUrl: './employe-component.html',
  styleUrl: './employe-component.scss',
})
export class EmployeComponent {

  showForm = false;
  isEditMode = false;
  employes: Employe[] = [];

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

  onEmployeAjoute(employe: Employe): void {
    this.ngZone.run(() => {
      this.employes = [...this.employes, employe];
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }

  onEmployeModifie(employe: Employe): void {
    this.ngZone.run(() => {
      const index = this.employes.findIndex(e => e.id === employe.id);
      if (index !== -1) {
        this.employes = [
          ...this.employes.slice(0, index),
          employe,
          ...this.employes.slice(index + 1),
        ];
      }
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }
}