import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Conge, CongeStatut, CONGE_STATUT_LABELS, TYPE_CONGE_LABELS } from '../../../model/conge';
import { CongeService } from '../../../services/conge-service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-liste-conges',
  standalone: false,
  templateUrl: './liste-conges.html',
  styleUrl: './liste-conges.scss',
})
export class ListeConges implements OnInit, OnDestroy {

  @Input() conges: Conge[] = [];
  loading = false;
  messageErreur = '';
  congeASupprimer: Conge | null = null;

  readonly statutLabels = CONGE_STATUT_LABELS;
  readonly typeLabels   = TYPE_CONGE_LABELS;

  private routerSub!: Subscription;

  constructor(
    private congeService: CongeService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.recupererConges();
    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.recupererConges());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  recupererConges(): void {
    this.loading = true;
    this.messageErreur = '';

    this.congeService.getConges().subscribe({
      next: (conges: Conge[]) => {
        this.ngZone.run(() => {
          this.conges = [...conges];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Une erreur est survenue lors du chargement des congés.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  voirDetail(id: number): void {
    this.router.navigate(['/detail-conge', id]);
  }

  modifier(id: number): void {
    this.router.navigate(['/form-conge', id]);
  }

  confirmerSuppression(conge: Conge): void {
    this.congeASupprimer = conge;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.congeASupprimer = null;
    this.cdr.detectChanges();
  }

  supprimerConge(): void {
    if (!this.congeASupprimer?.id) return;

    this.congeService.deleteConge(this.congeASupprimer.id).subscribe({
      next: () => {
        this.ngZone.run(() => {
          this.conges = this.conges.filter(c => c.id !== this.congeASupprimer?.id);
          this.congeASupprimer = null;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors de la suppression.';
          this.congeASupprimer = null;
          this.cdr.detectChanges();
        });
      }
    });
  }

  badgeClass(statut: CongeStatut): string {
    const map: Record<CongeStatut, string> = {
      EN_ATTENTE: 'bg-warning text-dark',
      EN_COURS:   'bg-secondary',
      ACCEPTE:    'bg-success',
      REFUSE:     'bg-danger',
    };
    return map[statut] ?? 'bg-secondary';
  }

  // Calcul durée en jours entre deux dates ISO "yyyy-MM-dd"
  calculerDuree(dateDebut: string, dateFin: string): number {
    if (!dateDebut || !dateFin) return 0;
    const debut = new Date(dateDebut);
    const fin   = new Date(dateFin);
    return Math.max(0, Math.ceil((fin.getTime() - debut.getTime()) / (1000 * 60 * 60 * 24)));
  }
}