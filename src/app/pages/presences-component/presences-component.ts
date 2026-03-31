import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { Presence } from '../../model/presence';

@Component({
  selector: 'app-presences-component',
  standalone: false,
  templateUrl: './presences-component.html',
  styleUrl: './presences-component.scss',
})
export class PresencesComponent {

  showForm = false;
  isEditMode = false;
  presences: Presence[] = [];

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

  onPresenceAjoutee(presence: Presence): void {
    this.ngZone.run(() => {
      this.presences = [...this.presences, presence];
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }

  onPresenceModifiee(presence: Presence): void {
    this.ngZone.run(() => {
      const index = this.presences.findIndex(p => p.id === presence.id);
      if (index !== -1) {
        this.presences = [
          ...this.presences.slice(0, index),
          presence,
          ...this.presences.slice(index + 1),
        ];
      }
      this.showForm = false;
      this.cdr.detectChanges();
    });
  }
}