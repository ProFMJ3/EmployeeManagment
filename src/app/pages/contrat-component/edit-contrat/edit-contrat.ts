import { Component, EventEmitter, Output, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { Contrat, ContratCreate } from '../../../model/contrat';
import { ContratService } from '../../../services/contrat-service';
import { EmployeService } from '../../../services/employe-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employe } from '../../../model/employe';

@Component({
  selector: 'app-edit-contrat',
  standalone: false,
  templateUrl: './edit-contrat.html',
  styleUrl: './edit-contrat.scss',
})
export class EditContrat implements OnInit {

  @Output() contratModifie: EventEmitter<Contrat> = new EventEmitter();

  isSubmit = false;
  messageErreur = '';
  loadingContrat = false;

  contrat: ContratCreate = {
    typeContrat: '',
    dateDebut: '',
    dateFin: '',
    salaireMensuel: 0,
    commentaires: '',
    employeeId: 0,
  };

  employees: Employe[] = [];
  loadingEmployes = false;

  constructor(
    private contratService: ContratService,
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
      this.loadingContrat = true;

      this.contratService.getContratById(id).subscribe({
        next: (data: ContratCreate) => {
          this.ngZone.run(() => {             // ← clé : rentrer dans la zone Angular
            this.contrat = { ...data };       // spread pour déclencher la détection
            this.loadingContrat = false;
            this.cdr.detectChanges();         // ← forcer le rendu du formulaire
          });
        },
        error: (e) => {
          console.error(e);
          this.ngZone.run(() => {
            this.messageErreur = 'Impossible de charger les données du contrat.';
            this.loadingContrat = false;
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  gestionFormContrat(): void {
    if (!this.contrat.dateDebut || !this.contrat.dateFin || !this.contrat.employeeId) {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmit = true;
    this.messageErreur = '';

    const id = this.route.snapshot.params['id'];

    this.contratService.updateContrat(id, this.contrat).subscribe({
      next: (result: Contrat) => {
        this.ngZone.run(() => {
          this.isSubmit = false;
          this.contratModifie.emit(result);
          this.router.navigate(['/contrat', result.id]);
        });
      },
      error: (error) => {
        this.ngZone.run(() => {
          this.isSubmit = false;
          this.messageErreur = 'Une erreur est survenue lors de la modification du contrat.';
          console.error(error);
          this.cdr.detectChanges();
        });
      }
    });
  }

  getEmployes(): void {
    this.loadingEmployes = true;
    this.employeService.getEmployes().subscribe({
      next: (employes: Employe[]) => {
        this.ngZone.run(() => {
          this.employees = [...employes];
          this.loadingEmployes = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors du chargement des employés.';
          this.loadingEmployes = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  annuler(): void {
    this.router.navigate(['/contrat']);
  }
}