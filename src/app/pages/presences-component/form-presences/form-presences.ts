import { Component, OnInit, Output, EventEmitter, ChangeDetectorRef, NgZone } from '@angular/core';
import { PresenceService } from '../../../services/presence-service';
import { EmployeService } from '../../../services/employe-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Presence, PresenceCreate, PresenceStatut, PRESENCE_STATUT_LABELS } from '../../../model/presence';
import { Employe } from '../../../model/employe';

@Component({
  selector: 'app-form-presences',
  standalone: false,
  templateUrl: './form-presences.html',
  styleUrl: './form-presences.scss',
})
export class FormPresences implements OnInit {

  @Output() presenceAjoutee  = new EventEmitter<Presence>();
  @Output() presenceModifiee = new EventEmitter<Presence>();

  isSubmit   = false;
  isEditMode = false;
  messageErreur = '';

  presence: PresenceCreate = {
    date:         '',
    heureArrivee: '',
    heureDepart:  '',
    statut:       'PRESENT',
    employeeId:   0,
  };

  employes: Employe[] = [];
  loading = false;

  readonly statuts: { value: PresenceStatut; label: string }[] = [
    { value: 'PRESENT', label: PRESENCE_STATUT_LABELS.PRESENT },
    { value: 'ABSENT',  label: PRESENCE_STATUT_LABELS.ABSENT  },
    { value: 'RETARD',  label: PRESENCE_STATUT_LABELS.RETARD  },
    { value: 'CONGE',   label: PRESENCE_STATUT_LABELS.CONGE   },
  ];

  constructor(
    private presenceService: PresenceService,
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
      this.presenceService.getPresenceById(id).subscribe({
        next: (data: any) => {
          this.ngZone.run(() => {
            this.presence = {
              id:           data.id,
              date:         data.date,
              heureArrivee: data.heureArrivee ?? '',
              heureDepart:  data.heureDepart  ?? '',
              statut:       data.statut,
              employeeId:   data.employee?.id ?? data.employeeId,
            };
            this.cdr.detectChanges();
          });
        },
        error: (e) => {
          console.error(e);
          this.messageErreur = 'Impossible de charger les données de la présence.';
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

  gestionFormPresence(): void {
    if (!this.presence.date || !this.presence.employeeId) {
      this.messageErreur = 'Veuillez remplir tous les champs obligatoires.';
      this.cdr.detectChanges();
      return;
    }

    // Si heure départ renseignée, elle doit être après heure arrivée
    if (
      this.presence.heureArrivee &&
      this.presence.heureDepart  &&
      this.presence.heureDepart <= this.presence.heureArrivee
    ) {
      this.messageErreur = 'L\'heure de départ doit être après l\'heure d\'arrivée.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmit = true;
    this.messageErreur = '';

    if (this.isEditMode) {
      const id = this.route.snapshot.params['id'];
      this.presenceService.updatePresence(id, this.presence).subscribe({
        next: (result: Presence) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.presenceModifiee.emit(result);
            this.router.navigate(['/presence']);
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
      this.presenceService.ajouterPresence(this.presence).subscribe({
        next: (data: Presence) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.presenceAjoutee.emit(data);
            this.router.navigate(['/presence']);
          });
        },
        error: (e) => {
          this.ngZone.run(() => {
            this.isSubmit = false;
            this.messageErreur = 'Erreur lors de l\'enregistrement de la présence.';
            console.error(e);
            this.cdr.detectChanges();
          });
        }
      });
    }
  }

  annuler(): void {
    this.router.navigate(['/presence']);
  }
}