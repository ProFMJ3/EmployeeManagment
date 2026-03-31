import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { DepartementService } from '../../../services/departement-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-departement',
  standalone: false,
  templateUrl: './edit-departement.html',
  styleUrl: './edit-departement.scss',
})
export class EditDepartement implements OnInit {

  departementData: any = {
    nom: '',
    description: ''
  };

  messageErreur = '';
  messageSucees = '';

  constructor(
    private departementService: DepartementService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];

    this.departementService.getDepartementById(id).subscribe({
      next: (data: any) => {
        this.ngZone.run(() => {           // ← clé : réintégrer dans la zone Angular
          this.departementData = { ...data };
          this.cdr.detectChanges();       // ← forcer le rendu du formulaire
        });
      },
      error: (e) => {
        console.error(e);
        this.messageErreur = 'Impossible de charger le département';
        this.cdr.detectChanges();
      }
    });
  }

  updateDepartement(): void {
    const id = this.route.snapshot.params['id'];

    this.departementService.updateDepartement(id, this.departementData).subscribe({
      next: (result) => {
        this.router.navigate(['/liste-departements/' + result.id]);
      },
      error: (e) => {
        console.error(e);
        this.messageErreur = 'Erreur lors de la mise à jour';
        this.cdr.detectChanges();
      }
    });
  }
}
