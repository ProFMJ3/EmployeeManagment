import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Contrat } from '../../../model/contrat';
import { ContratService } from '../../../services/contrat-service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-liste-contrat',
  standalone: false,
  templateUrl: './liste-contrat.html',
  styleUrl: './liste-contrat.scss',
})
export class ListeContrat implements OnInit, OnDestroy {

  @Input() contrats: Contrat[] = [];
  loading = false;
  messageErreur = '';
  contratASupprimer: Contrat | null = null;

  private routerSub!: Subscription;

  constructor(
    private contratService: ContratService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.recupererContrats();

    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.recupererContrats());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  recupererContrats(): void {
    this.loading = true;
    this.messageErreur = '';

    this.contratService.getContrats().subscribe({
      next: (contrats: Contrat[]) => {
        this.ngZone.run(() => {
          this.contrats = [...contrats];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Une erreur est survenue lors du chargement des contrats.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  voirDetail(id: number): void {
    this.router.navigate(['/contrat', id]);
  }

  modifier(id: number): void {
    this.router.navigate(['/contrat/edit', id]);
  }

  confirmerSuppression(contrat: Contrat): void {
    this.contratASupprimer = contrat;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.contratASupprimer = null;
    this.cdr.detectChanges();
  }

  estExpire(dateFin?: string): boolean {
    if (!dateFin) return false;
    return new Date(dateFin) < new Date();
  }

  supprimerContrat(): void {
    if (!this.contratASupprimer?.id) return;

    this.contratService.deleteContrat(this.contratASupprimer.id).subscribe({
      next: () => {
        this.ngZone.run(() => {
          this.contrats = this.contrats.filter(c => c.id !== this.contratASupprimer?.id);
          this.contratASupprimer = null;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors de la suppression.';
          this.contratASupprimer = null;
          this.cdr.detectChanges();
        });
      }
    });
  }
}