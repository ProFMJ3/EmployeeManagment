import { Component, EventEmitter, Output, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { Contrat, ContratCreate } from '../../../model/contrat';
import { ContratService } from '../../../services/contrat-service';
import { EmployeService } from '../../../services/employe-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employe } from '../../../model/employe';

@Component({
  selector: 'app-ajout-contrat',
  standalone: false,
  templateUrl: './ajout-contrat.html',
  styleUrl: './ajout-contrat.scss',
})
export class AjoutContrat implements OnInit {

  @Output() contratSoumit: EventEmitter<Contrat> = new EventEmitter();

  isSubmit = false;
  messageErreur = '';

  contrat: ContratCreate = {
    typeContrat: '',
    dateDebut: '',
    dateFin: '',
    salaireMensuel: 0,
    commentaires: '',
    employeeId: 0,
  };

  employees: Employe[] = [];
  loading = false;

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
  }

  gestionFormContrat(): void {
    if (!this.contrat.dateDebut || !this.contrat.dateFin || !this.contrat.employeeId) {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmit = true;
    this.messageErreur = '';

    this.contratService.ajouterContrat(this.contrat).subscribe({
      next: (data: Contrat) => {
        this.ngZone.run(() => {
          this.isSubmit = false;
          this.contratSoumit.emit(data);
          this.cdr.detectChanges();
        });
      },
      error: (error) => {
        this.ngZone.run(() => {
          this.isSubmit = false;
          this.messageErreur = 'Une erreur est survenue lors de l\'ajout du contrat.';
          console.error(error);
          this.cdr.detectChanges();
        });
      }
    });
  }

  getEmployes(): void {
    this.loading = true;
    this.employeService.getEmployes().subscribe({
      next: (employes: Employe[]) => {
        this.ngZone.run(() => {
          this.employees = [...employes];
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

  annuler(): void {
    this.router.navigate(['/contrat']);
  }
}