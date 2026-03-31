import { Component, OnInit, Output, EventEmitter, ChangeDetectorRef, NgZone } from '@angular/core';
import { Poste, PosteCreation } from '../../../model/poste';
import { Departement } from '../../../model/departement';
import { DepartementService } from '../../../services/departement-service';
import { ActivatedRoute, Router } from '@angular/router';
import { PosteService } from '../../../services/poste-service';

@Component({
  selector: 'app-form-poste',
  standalone: false,
  templateUrl: './form-poste.html',
  styleUrl: './form-poste.scss',
})
export class FormPoste implements OnInit {

  @Output() posteSoumit  = new EventEmitter<Poste>();
  @Output() posteModifie = new EventEmitter<Poste>();

  isSubmit   = false;
  isEditMode = false;
  messageErreur = '';

  poste: PosteCreation = {
    libelle:       '',
    description:   '',
    departementId: 0,
  };

  departements: Departement[] = [];
  loading = false;

  constructor(
    private posteService:  PosteService,
    private departService: DepartementService,
    private route:         ActivatedRoute,
    private router:        Router,
    private cdr:           ChangeDetectorRef,
    private ngZone:        NgZone
  ) {}

  ngOnInit(): void {
    this.getDepartments();

    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;

      this.posteService.getPosteById(id).subscribe({
        next: (data: any) => {
          this.ngZone.run(() => {
            this.poste = {
              libelle:       data.libelle       ?? '',
              description:   data.description   ?? '',
              // L'API peut retourner departement imbriqué OU departementId
              departementId: data.departement?.id ?? data.departementId ?? 0,
            };
            this.cdr.detectChanges();
          });
        },
        error: (e) => {
          console.error(e);
          this.ngZone.run(() => {
            this.messageErreur = 'Impossible de charger les données du poste.';
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  getDepartments(): void {
    this.loading = true;
    this.departService.getDepartements().subscribe({
      next: (departements: Departement[]) => {
        this.ngZone.run(() => {
          this.departements = [...departements];
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors du chargement des départements.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  gestionFormposte(): void {
    if (!this.poste.libelle || !this.poste.departementId) {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmit = true;
    this.messageErreur = '';

    if (this.isEditMode) {
      const id = this.route.snapshot.params['id'];

      this.posteService.updatePoste(id, this.poste).subscribe({
        next: (result: Poste) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.posteModifie.emit(result);
            this.router.navigate(['/poste']);
          });
        },
        error: (e) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Erreur lors de la modification du poste.';
            console.error(e);
            this.cdr.detectChanges();
          });
        }
      });

    } else {
      this.posteService.ajouterPoste(this.poste).subscribe({
        next: (data: Poste) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.posteSoumit.emit(data);
            this.router.navigate(['/poste']);
          });
        },
        error: (e) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Erreur lors de l\'ajout du poste.';
            console.error(e);
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  annuler(): void {
    this.router.navigate(['/poste']);
  }
}