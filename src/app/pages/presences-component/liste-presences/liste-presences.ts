import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Presence, PresenceStatut, PRESENCE_STATUT_LABELS } from '../../../model/presence';
import { PresenceService } from '../../../services/presence-service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-liste-presences',
  standalone: false,
  templateUrl: './liste-presences.html',
  styleUrl: './liste-presences.scss',
})
export class ListePresences implements OnInit, OnDestroy {

  @Input() presences: Presence[] = [];
  loading = false;
  messageErreur = '';
  presenceASupprimer: Presence | null = null;

  readonly statutLabels = PRESENCE_STATUT_LABELS;

  private routerSub!: Subscription;

  constructor(
    private presenceService: PresenceService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.recupererPresences();
    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.recupererPresences());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  recupererPresences(): void {
    this.loading = true;
    this.messageErreur = '';

    this.presenceService.getPresences().subscribe({
      next: (presences: Presence[]) => {
        this.ngZone.run(() => {
          this.presences = [...presences];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Une erreur est survenue lors du chargement des présences.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  voirDetail(id: number): void {
    this.router.navigate(['/presence', id]);
  }

  modifier(id: number): void {
    this.router.navigate(['/presence/edit', id]);
  }

  confirmerSuppression(presence: Presence): void {
    this.presenceASupprimer = presence;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.presenceASupprimer = null;
    this.cdr.detectChanges();
  }

  supprimerPresence(): void {
    if (!this.presenceASupprimer?.id) return;

    this.presenceService.deletePresence(this.presenceASupprimer.id).subscribe({
      next: () => {
        this.ngZone.run(() => {
          this.presences = this.presences.filter(p => p.id !== this.presenceASupprimer?.id);
          this.presenceASupprimer = null;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors de la suppression.';
          this.presenceASupprimer = null;
          this.cdr.detectChanges();
        });
      }
    });
  }

  badgeClass(statut: PresenceStatut): string {
    const map: Record<PresenceStatut, string> = {
      PRESENT: 'bg-success',
      ABSENT:  'bg-danger',
      RETARD:  'bg-warning text-dark',
      CONGE:   'bg-secondary',
    };
    return map[statut] ?? 'bg-secondary';
  }

  // Calcul heures travaillées depuis deux strings "HH:mm"
  calculerHeures(arrivee: string, depart: string): string {
    const [hA, mA] = arrivee.split(':').map(Number);
    const [hD, mD] = depart.split(':').map(Number);
    const totalMin = (hD * 60 + mD) - (hA * 60 + mA);
    if (totalMin <= 0) return '—';
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return m > 0 ? `${h}h ${m}min` : `${h}h`;
  }
}