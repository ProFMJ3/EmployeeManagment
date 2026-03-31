import { Component, OnInit, Output, EventEmitter, ChangeDetectorRef, NgZone } from '@angular/core';
import { CongeService } from '../../../services/conge-service';
import { EmployeService } from '../../../services/employe-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Conge, CongeCreate, TypeConge, CongeStatut, TYPE_CONGE_LABELS, CONGE_STATUT_LABELS } from '../../../model/conge';
import { Employe } from '../../../model/employe';

@Component({
  selector: 'app-form-conges',
  standalone: false,
  templateUrl: './form-conges.html',
  styleUrl: './form-conges.scss',
})
export class FormConges implements OnInit {

  @Output() congeAjoute  = new EventEmitter<Conge>();
  @Output() congeModifie = new EventEmitter<Conge>();

  isSubmit   = false;
  isEditMode = false;
  messageErreur = '';

  conge: CongeCreate = {
    dateDebut:  '',
    dateFin:    '',
    type:       'ANNUEL',
    statut:     'EN_ATTENTE',
    employeeId: 0,
  };

  employes: Employe[] = [];
  loading = false;

  readonly typesConge: { value: TypeConge; label: string }[] = [
    { value: 'ANNUEL',     label: TYPE_CONGE_LABELS.ANNUEL },
    { value: 'MALADIE',    label: TYPE_CONGE_LABELS.MALADIE },
    { value: 'MATERNITE',  label: TYPE_CONGE_LABELS.MATERNITE },
    { value: 'PATERNITE',  label: TYPE_CONGE_LABELS.PATERNITE },
    { value: 'SANS_SOLDE', label: TYPE_CONGE_LABELS.SANS_SOLDE },
  ];

  readonly statuts: { value: CongeStatut; label: string }[] = [
    { value: 'EN_ATTENTE', label: CONGE_STATUT_LABELS.EN_ATTENTE },
    { value: 'EN_COURS',   label: CONGE_STATUT_LABELS.EN_COURS },
    { value: 'ACCEPTE',    label: CONGE_STATUT_LABELS.ACCEPTE },
    { value: 'REFUSE',     label: CONGE_STATUT_LABELS.REFUSE },
  ];

  constructor(
    private congeService: CongeService,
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
      this.congeService.getCongeById(id).subscribe({
        next: (data: any) => {
          this.ngZone.run(() => {
            this.conge = {
              id:         data.id,
              dateDebut:  data.dateDebut,
              dateFin:    data.dateFin,
              type:       data.type,
              statut:     data.statut,
              employeeId: data.employee?.id ?? data.employeeId,
            };
            this.cdr.detectChanges();
          });
        },
        error: (e) => {
          console.error(e);
          this.messageErreur = 'Impossible de charger les données du congé.';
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

  gestionFormConge(): void {
    if (!this.conge.dateDebut || !this.conge.dateFin || !this.conge.employeeId) {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires.';
      this.cdr.detectChanges();
      return;
    }
    if (this.conge.dateFin < this.conge.dateDebut) {
      this.messageErreur = 'La date de fin doit être après la date de début.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmit = true;
    this.messageErreur = '';

    if (this.isEditMode) {
      const id = this.route.snapshot.params['id'];
      this.congeService.updateConge(id, this.conge).subscribe({
        next: (result: Conge) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.congeModifie.emit(result);
            this.router.navigate(['/conge']);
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
      this.congeService.ajouterConge(this.conge).subscribe({
        next: (data: Conge) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.congeAjoute.emit(data);
            this.router.navigate(['/conge']);
          });
        },
        error: (e) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Erreur lors de l\'ajout du congé.';
            console.error(e);
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  annuler(): void {
    this.router.navigate(['/conge']);
  }
}