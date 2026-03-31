import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { Presence, PresenceStatut, PRESENCE_STATUT_LABELS } from '../../../model/presence';
import { PresenceService } from '../../../services/presence-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detail-presences',
  standalone: false,
  templateUrl: './detail-presences.html',
  styleUrl: './detail-presences.scss',
})
export class DetailPresences implements OnInit {

  presence: Presence | undefined;
  loading = false;
  messageErreur = '';
  confirmerSupp = false;

  readonly statutLabels = PRESENCE_STATUT_LABELS;

  constructor(
    private presenceServ: PresenceService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loading = true;

    this.presenceServ.getPresenceById(id).subscribe({
      next: (data: Presence) => {
        this.ngZone.run(() => {
          this.presence = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Impossible de charger les informations de la présence.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  badgeStatut(statut: PresenceStatut): string {
    const map: Record<PresenceStatut, string> = {
      PRESENT: 'bg-success',
      ABSENT:  'bg-danger',
      RETARD:  'bg-warning text-dark',
      CONGE:   'bg-info text-dark',
    };
    return map[statut] ?? 'bg-secondary';
  }

  // Calcul heures travaillées depuis deux strings "HH:mm"
  getHeuresTravaillees(): string {
    if (!this.presence?.heureArrivee || !this.presence?.heureDepart) return '—';
    const [hA, mA] = this.presence.heureArrivee.split(':').map(Number);
    const [hD, mD] = this.presence.heureDepart.split(':').map(Number);
    const totalMin = (hD * 60 + mD) - (hA * 60 + mA);
    if (totalMin <= 0) return '—';
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return m > 0 ? `${h}h ${m}min` : `${h}h`;
  }

  estEnRetard(): boolean {
    if (!this.presence?.heureArrivee) return false;
    const [h, m] = this.presence.heureArrivee.split(':').map(Number);
    return h > 9 || (h === 9 && m > 0);
  }

  modifier(): void {
    this.router.navigate(['/form-presence', this.presence?.id]);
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
    if (!this.presence?.id) return;

    this.presenceServ.deletePresence(this.presence.id).subscribe({
      next: () => {
        this.router.navigate(['/presence']);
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
    this.router.navigate(['/presence']);
  }
}