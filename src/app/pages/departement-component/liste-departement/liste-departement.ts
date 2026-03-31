import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { DepartementService } from '../../../services/departement-service';
import { Departement } from '../../../model/departement';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-liste-departement',
  standalone: false,
  templateUrl: './liste-departement.html',
  styleUrl: './liste-departement.scss',
})
export class ListeDepartement implements OnInit, OnDestroy {
  @Input() departements: Departement[] = [];
  loading: boolean = false;
  messageErreur = '';

  private routerSub!: Subscription;

  constructor(
    private departementService: DepartementService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.recupererDepartements();

    // Recharger les données à chaque fois qu'on navigue vers cette page
    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.recupererDepartements();
      });
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }

  recupererDepartements(): void {
    this.loading = true;
    this.messageErreur = '';

    this.departementService.getDepartements().subscribe({
      next: (departements: Departement[]) => {
        this.ngZone.run(() => {
          this.departements = [...departements]; // nouveau tableau = détection garantie
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Une erreur est survenue lors du chargement';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }
}