import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Salaire } from '../../../model/salaire';
import { SalaireService } from '../../../services/salaire-service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-liste-salaire',
  standalone: false,
  templateUrl: './liste-salaire.html',
  styleUrl: './liste-salaire.scss',
})
export class ListeSalaire implements OnInit, OnDestroy {

  @Input() salaires: Salaire[] = [];
  loading = false;
  messageErreur = '';
  salaireASupprimer: Salaire | null = null;

  private routerSub!: Subscription;

  constructor(
    private salaireService: SalaireService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.recupererSalaires();
    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.recupererSalaires());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  recupererSalaires(): void {
    this.loading = true;
    this.messageErreur = '';

    this.salaireService.getSalaires().subscribe({
      next: (salaires: Salaire[]) => {
        this.ngZone.run(() => {
          this.salaires = [...salaires];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Une erreur est survenue lors du chargement des salaires.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  modifier(id: number): void {
    this.router.navigate(['/salaire/edit', id]);
  }

  voirDetail(id: number): void {
    this.router.navigate(['/salaire', id]);
  }

  confirmerSuppression(salaire: Salaire): void {
    this.salaireASupprimer = salaire;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.salaireASupprimer = null;
    this.cdr.detectChanges();
  }

  supprimerSalaire(): void {
    if (!this.salaireASupprimer?.id) return;

    this.salaireService.deleteSalaire(this.salaireASupprimer.id).subscribe({
      next: () => {
        this.ngZone.run(() => {
          this.salaires = this.salaires.filter(s => s.id !== this.salaireASupprimer?.id);
          this.salaireASupprimer = null;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.messageErreur = 'Erreur lors de la suppression.';
        this.salaireASupprimer = null;
        this.cdr.detectChanges();
      }
    });
  }
}