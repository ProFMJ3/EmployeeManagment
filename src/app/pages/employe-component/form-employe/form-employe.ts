import { Component, OnInit, Output, EventEmitter, ChangeDetectorRef, NgZone } from '@angular/core';
import { EmployeService } from '../../../services/employe-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Poste } from '../../../model/poste';
import { PosteService } from '../../../services/poste-service';
import { EmployeCreate } from '../../../model/employe';

@Component({
  selector: 'app-form-employe',
  standalone: false,
  templateUrl: './form-employe.html',
  styleUrl: './form-employe.scss',
})
export class FormEmploye implements OnInit {

  @Output() employeAjoute = new EventEmitter<any>();
  @Output() employeModifie = new EventEmitter<any>();

  isSubmit = false;
  messageErreur = '';
  isEditMode = false;

  employe: EmployeCreate = {
    matricule: '',
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    posteId: 0,
    dateEmbauche: '',
    salaire: 0,
    statut: 'ACTIF',
  };

  postes: Poste[] = [];
  loading = false;

  constructor(
    private employeService: EmployeService,
    private posteService: PosteService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.getPostes();

    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;

      this.employeService.getEmployeById(id).subscribe({
        next: (data: EmployeCreate) => {
          this.ngZone.run(() => {           // ← clé : rentrer dans la zone Angular
            this.employe = { ...data };     // spread pour déclencher la détection
            this.cdr.detectChanges();       // ← forcer le rendu du formulaire
          });
        },
        error: (e) => {
          console.error(e);
          this.messageErreur = 'Impossible de charger les données de l\'employé.';
          this.cdr.detectChanges();
        }
      });
    }
  }

  getPostes(): void {
    this.loading = true;
    this.posteService.getpostes().subscribe({
      next: (postes: Poste[]) => {
        this.ngZone.run(() => {
          this.postes = [...postes];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors du chargement des postes.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  gestionFormEmploye(): void {
    // Validation basique
    if (!this.employe.nom || !this.employe.prenom || !this.employe.posteId) {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmit = true;
    this.messageErreur = '';

    if (this.isEditMode) {
      const id = this.route.snapshot.params['id'];

      this.employeService.updateEmploye(id, this.employe).subscribe({
        next: (result) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.employeModifie.emit(result);   // notifier le parent
            this.router.navigate(['/liste-employe']);
          });
        },
        error: (error) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Une erreur est survenue lors de la modification.';
            console.error(error);
            this.cdr.detectChanges();
          });
        }
      });

    } else {
      this.employeService.ajouterEmploye(this.employe).subscribe({
        next: (data) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.employeAjoute.emit(data);      // notifier le parent
            this.router.navigate(['/liste-employe']);
          });
        },
        error: (error) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Une erreur est survenue lors de l\'ajout de l\'employé.';
            console.error(error);
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  annuler(): void {
    this.router.navigate(['/liste-employe']);
  }
}