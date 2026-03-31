import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Employe } from '../../../model/employe';
import { EmployeService } from '../../../services/employe-service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-liste-employe',
  standalone: false,
  templateUrl: './liste-employe.html',
  styleUrl: './liste-employe.scss',
})
export class ListeEmploye implements OnInit, OnDestroy {

  @Input() employes: Employe[] = [];
  loading = false;
  messageErreur = '';
  employeASupprimer: Employe | null = null;

  private routerSub!: Subscription;

  constructor(
    private employeService: EmployeService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.recupererEmployes();

    // Recharger à chaque navigation vers cette page
    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.recupererEmployes();
      });
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }

  recupererEmployes(): void {
    this.loading = true;
    this.messageErreur = '';

    this.employeService.getEmployes().subscribe({
      next: (employes: Employe[]) => {
        this.ngZone.run(() => {
          this.employes = [...employes];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Une erreur est survenue lors du chargement des employés.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  voirDetail(id: number): void {
    this.router.navigate(['/liste-employe', id]);
  }

  modifier(id: number): void {
    this.router.navigate(['/form-employe/edit', id]);
  }

  confirmerSuppression(employe: Employe): void {
    this.employeASupprimer = employe;
  }

  

  supprimerEmploye(): void {
    if (!this.employeASupprimer?.id) return;

    this.employeService.deleteEmploye(this.employeASupprimer.id).subscribe({
      next: () => {
        this.ngZone.run(() => {
          this.employes = this.employes.filter(e => e.id !== this.employeASupprimer?.id);
          this.employeASupprimer = null;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.messageErreur = 'Erreur lors de la suppression.';
        this.cdr.detectChanges();
      }
    });
  }

  annulerSuppression(): void {
    this.employeASupprimer = null;
  }
}