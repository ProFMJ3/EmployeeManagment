import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PosteService } from '../../../services/poste-service';
import { Poste } from '../../../model/poste';

@Component({
  selector: 'app-detail-poste',
  standalone: false,
  templateUrl: './detail-poste.html',
  styleUrl: './detail-poste.scss',
})
export class DetailPoste implements OnInit {

  poste: Poste | undefined;
  loading = false;
  messageErreur = '';
  confirmerSupp = false;

  constructor(
    private posteServ: PosteService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loading = true;

    this.posteServ.getPosteById(id).subscribe({
      next: (data: Poste) => {
        this.ngZone.run(() => {
          this.poste = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Impossible de charger ce poste.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  demanderSuppression(): void {
    this.confirmerSupp = true;
    this.cdr.detectChanges();
  }

  annulerSuppression(): void {
    this.confirmerSupp = false;
    this.cdr.detectChanges();
  }

  delete(id?: number): void {
    if (!id) return;

    this.posteServ.deletePoste(id).subscribe({
      next: () => {
        this.router.navigate(['/poste']);
      },
      error: (e) => {
        console.error(e);
        this.ngZone.run(() => {
          this.messageErreur = 'Erreur lors de la suppression.';
          this.confirmerSupp = false;
          this.cdr.detectChanges();
        });
      }
    });
  }
}