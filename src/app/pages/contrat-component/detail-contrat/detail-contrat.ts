import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { Contrat } from '../../../model/contrat';
import { ContratService } from '../../../services/contrat-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detail-contrat',
  standalone: false,
  templateUrl: './detail-contrat.html',
  styleUrl: './detail-contrat.scss',
})
export class DetailContrat implements OnInit {

  contrat: Contrat | undefined;
  loading = false;
  messageErreur = '';
  confirmerSupp = false;

  constructor(
    private contratServ: ContratService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loading = true;

    this.contratServ.getContratById(id).subscribe({
      next: (data: Contrat) => {
        this.ngZone.run(() => {
          this.contrat = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Impossible de charger les informations du contrat.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  modifier(): void {
    this.router.navigate(['/edit-contrat', this.contrat?.id]);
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
    if (!this.contrat?.id) return;

    this.contratServ.deleteContrat(this.contrat.id).subscribe({
      next: () => {
        this.router.navigate(['/contrat']);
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
    this.router.navigate(['/contrat']);
  }

  estExpire(dateFin?: string): boolean {
    if (!dateFin) return false;
    return new Date(dateFin) < new Date();
  }
}