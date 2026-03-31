import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { Conge } from '../../model/conge';

@Component({
  selector: 'app-conges-component',
  standalone: false,
  templateUrl: './conges-component.html',
  styleUrl: './conges-component.scss',
})
export class CongesComponent {

  showForm = false;
  isEditMode = false;
  conges: Conge[] = [];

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

  onCongeAjoute(conge: Conge): void {
    this.ngZone.run(() => {
      this.conges = [...this.conges, conge];
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }

  onCongeModifie(conge: Conge): void {
    this.ngZone.run(() => {
      const index = this.conges.findIndex(c => c.id === conge.id);
      if (index !== -1) {
        this.conges = [
          ...this.conges.slice(0, index),
          conge,
          ...this.conges.slice(index + 1),
        ];
      }
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }
}