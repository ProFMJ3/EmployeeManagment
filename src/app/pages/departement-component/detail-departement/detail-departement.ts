import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartementService } from '../../../services/departement-service';
import { Departement } from '../../../model/departement';

@Component({
  selector: 'app-detail-departement',
  standalone: false,
  templateUrl: './detail-departement.html',
  styleUrl: './detail-departement.scss',
})
export class DetailDepartement implements OnInit {

  departement: Departement | undefined;
  loading = false;
  messageErreur = '';
  confirmerSupp = false;

  constructor(
    private depServ: DepartementService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loading = true;

    this.depServ.getDepartementById(id).subscribe({
      next: (data: Departement) => {
        this.ngZone.run(() => {
          this.departement = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Impossible de charger ce département.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  demanderSuppression(): void {
    this.confirmerSupp = true;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.confirmerSupp = false;
    this.cdr.detectChanges();
  }

  delete(id?: number): void {
    if (!id) return;

    this.depServ.deleteDepartement(id).subscribe({
      next: () => {
        this.router.navigate(['/departement']);
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors de la suppression.';
          this.confirmerSupp = false;
          this.cdr.detectChanges();
        });
      }
    });
  }
}