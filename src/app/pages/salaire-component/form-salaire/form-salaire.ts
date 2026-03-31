import { Component, OnInit, Output, EventEmitter, ChangeDetectorRef, NgZone } from '@angular/core';
import { SalaireService } from '../../../services/salaire-service';
import { EmployeService } from '../../../services/employe-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Salaire, SalaireCreate } from '../../../model/salaire';
import { Employe } from '../../../model/employe';

@Component({
  selector: 'app-form-salaire',
  standalone: false,
  templateUrl: './form-salaire.html',
  styleUrl: './form-salaire.scss',
})
export class FormSalaire implements OnInit {

  @Output() salaireAjoute  = new EventEmitter<Salaire>();
  @Output() salaireModifie = new EventEmitter<Salaire>();

  isSubmit   = false;
  isEditMode = false;
  messageErreur = '';

  salaire: SalaireCreate = {
    mois: '',
    annee: new Date().getFullYear(),
    montant: 0,
    datePaiement: '',
    employeeId: 0,
  };

  employes: Employe[] = [];
  loading = false;

  readonly mois = [
    'Janvier','Février','Mars','Avril','Mai','Juin',
    'Juillet','Août','Septembre','Octobre','Novembre','Décembre'
  ];

  constructor(
    private salaireService: SalaireService,
    private employeService: EmployeService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.getEmployes();

    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.salaireService.getSalaireById(id).subscribe({
        next: (data: any) => {
          this.ngZone.run(() => {
            // L'API retourne employee imbriqué, on extrait l'id
            this.salaire = {
              id:          data.id,
              mois:        data.mois,
              annee:       data.annee,
              montant:     data.montant,
              datePaiement:data.datePaiement,
              employeeId:  data.employee?.id ?? data.employeeId,
            };
            this.cdr.detectChanges();
          });
        },
        error: (e) => {
          console.error(e);
          this.messageErreur = 'Impossible de charger les données du salaire.';
          this.cdr.detectChanges();
        }
      });
    }
  }

  getEmployes(): void {
    this.loading = true;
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
          this.messageErreur = 'Erreur lors du chargement des employés.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  gestionFormSalaire(): void {
    if (!this.salaire.mois || !this.salaire.annee || !this.salaire.employeeId) {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmit = true;
    this.messageErreur = '';

    if (this.isEditMode) {
      const id = this.route.snapshot.params['id'];
      this.salaireService.updateSalaire(id, this.salaire).subscribe({
        next: (result: Salaire) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.salaireModifie.emit(result);
            this.router.navigate(['/salaire']);
          });
        },
        error: (e) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Erreur lors de la modification.';
            console.error(e);
            this.cdr.detectChanges();
          });
        }
      });
    } else {
      this.salaireService.ajouterSalaire(this.salaire).subscribe({
        next: (data: Salaire) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.salaireAjoute.emit(data);
            this.router.navigate(['/salaire']);
          });
        },
        error: (e) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Erreur lors de l\'ajout du salaire.';
            console.error(e);
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  annuler(): void {
    this.router.navigate(['/salaire']);
  }
}