import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Poste } from '../../../model/poste';
import { PosteService } from '../../../services/poste-service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-liste-poste',
  standalone: false,
  templateUrl: './liste-poste.html',
  styleUrl: './liste-poste.scss',
})
export class ListePoste implements OnInit, OnDestroy {

  @Input() postes: Poste[] = [];
  loading = false;
  messageErreur = '';
  posteASupprimer: Poste | null = null;

  // Recherche temps réel
  recherche = '';

  get postesFiltres(): Poste[] {
    if (!this.recherche.trim()) return this.postes;
    const q = this.recherche.toLowerCase();
    return this.postes.filter(p =>
      p.libelle?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      p.departement?.nom?.toLowerCase().includes(q)
    );
  }

  private routerSub!: Subscription;

  constructor(
    private posteService: PosteService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.recupererPostes();

    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.recupererPostes());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  recupererPostes(): void {
    this.loading = true;
    this.messageErreur = '';

    this.posteService.getpostes().subscribe({
      next: (postes: Poste[]) => {
        this.ngZone.run(() => {
          this.postes = [...postes];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Une erreur est survenue lors du chargement des postes.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  confirmerSuppression(poste: Poste): void {
    this.posteASupprimer = poste;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.posteASupprimer = null;
    this.cdr.detectChanges();
  }

  supprimerPoste(): void {
    if (!this.posteASupprimer?.id) return;

    this.posteService.deletePoste(this.posteASupprimer.id).subscribe({
      next: () => {
        this.ngZone.run(() => {
          this.postes = this.postes.filter(p => p.id !== this.posteASupprimer?.id);
          this.posteASupprimer = null;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors de la suppression.';
          this.posteASupprimer = null;
          this.cdr.detectChanges();
        });
      }
    });
  }
}