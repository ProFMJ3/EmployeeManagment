import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { Salaire } from '../../../model/salaire';
import { SalaireService } from '../../../services/salaire-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detail-salaire',
  standalone: false,
  templateUrl: './detail-salaire.html',
  styleUrl: './detail-salaire.scss',
})
export class DetailSalaire implements OnInit {

  salaire: Salaire | undefined;
  loading = false;
  messageErreur = '';
  confirmerSupp = false;

  constructor(
    private salaireServ: SalaireService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loading = true;

    this.salaireServ.getSalaireById(id).subscribe({
      next: (data: Salaire) => {
        this.ngZone.run(() => {
          this.salaire = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Impossible de charger les informations du salaire.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  modifier(): void {
    this.router.navigate(['/form-salaire', this.salaire?.id]);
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
    if (!this.salaire?.id) return;

    this.salaireServ.deleteSalaire(this.salaire.id).subscribe({
      next: () => {
        this.router.navigate(['/salaire']);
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
    this.router.navigate(['/salaire']);
  }
}