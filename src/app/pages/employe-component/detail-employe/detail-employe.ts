import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { Employe } from '../../../model/employe';
import { EmployeService } from '../../../services/employe-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detail-employe',
  standalone: false,
  templateUrl: './detail-employe.html',
  styleUrl: './detail-employe.scss',
})
export class DetailEmploye implements OnInit {

  employe: Employe | undefined;
  loading = false;
  messageErreur = '';
  confirmerSupp = false;

  constructor(
    private empServ: EmployeService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loading = true;

    this.empServ.getEmployeById(id).subscribe({
      next: (data: Employe) => {
        this.ngZone.run(() => {
          this.employe = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Impossible de charger les informations de l\'employé.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  modifier(): void {
    this.router.navigate(['/form-employe/edit', this.employe?.id]);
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
    if (!this.employe?.id) return;

    this.empServ.deleteEmploye(this.employe.id).subscribe({
      next: () => {
        this.router.navigate(['/liste-employe']);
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
    this.router.navigate(['/liste-employe']);
  }
}