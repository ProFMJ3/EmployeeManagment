import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { Conge, CongeStatut, CONGE_STATUT_LABELS, TYPE_CONGE_LABELS } from '../../../model/conge';
import { CongeService } from '../../../services/conge-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detail-conges',
  standalone: false,
  templateUrl: './detail-conges.html',
  styleUrl: './detail-conges.scss',
})
export class DetailConges implements OnInit {

  conge: Conge | undefined;
  loading = false;
  messageErreur = '';
  confirmerSupp = false;

  readonly statutLabels = CONGE_STATUT_LABELS;
  readonly typeLabels   = TYPE_CONGE_LABELS;

  constructor(
    private congeServ: CongeService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loading = true;

    this.congeServ.getCongeById(id).subscribe({
      next: (data: Conge) => {
        this.ngZone.run(() => {
          this.conge = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Impossible de charger les informations du congé.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  badgeStatut(statut: CongeStatut): string {
    const map: Record<CongeStatut, string> = {
      EN_ATTENTE: 'bg-warning text-dark',
      EN_COURS:   'bg-info text-dark',
      ACCEPTE:    'bg-success',
      REFUSE:     'bg-danger',
    };
    return map[statut] ?? 'bg-secondary';
  }

  // Calcul durée en jours entre deux dates ISO (yyyy-MM-dd)
  getDuree(): number {
    if (!this.conge?.dateDebut || !this.conge?.dateFin) return 0;
    const debut = new Date(this.conge.dateDebut);
    const fin   = new Date(this.conge.dateFin);
    return Math.max(0, Math.ceil((fin.getTime() - debut.getTime()) / (1000 * 60 * 60 * 24)));
  }

  modifier(): void {
    this.router.navigate(['/form-conge', this.conge?.id]);
  }

  demanderSuppression(): void {
    this.confirmerSupp = true;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.confirmerSupp = false;
    this.cdr.detectChanges();
  }

  delete(): void {
    if (!this.conge?.id) return;

    this.congeServ.deleteConge(this.conge.id).subscribe({
      next: () => {
        this.router.navigate(['/conge']);
      },
      error: (e) => {
        console.error(e);
        this.messageErreur = 'Erreur lors de la suppression.';
        this.confirmerSupp = false;
        this.cdr.detectChanges();
      }
    });
  }

  retourListe(): void {
    this.router.navigate(['/conge']);
  }
}