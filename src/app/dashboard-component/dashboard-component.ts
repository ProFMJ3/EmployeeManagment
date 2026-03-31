import { Component } from '@angular/core';
import { Dashboard } from '../model/dashboard';
import { DashboardService } from '../services/dashboard-service';
import { faHome, faUsers, faUser, faLayerGroup, faMapPin, faBuilding, faBriefcase, faClock, faCalendarDays, faFileContract, faMoneyBill, faCheck} from './../../../node_modules/@fortawesome/free-solid-svg-icons';
import { EmployeService } from '../services/employe-service';
import { Employe } from '../model/employe';
import { SalaireService } from '../services/salaire-service';
import { Salaire } from '../model/salaire';


@Component({
  selector: 'app-dashboard-component',
  standalone: false,
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
})
export class DashboardComponent {

  dashboard! : Dashboard;
  loading = false;
  messageErreur = '';  
  messageErreurSalaire = '';  



  faUser= faUser;
  faHome=faHome;
  faUsers=faUsers;  
  faBuilding = faBuilding;
  faBriefcase = faBriefcase;
  faClock= faClock;
  faCalendarDays=faCalendarDays;
  faFileContract=faFileContract;
  faMoney= faMoneyBill;
  faCheck= faCheck;

  employes : Employe[] = [];
  salaires : Salaire[] = [];
  
  constructor(private dashdoardService: DashboardService, private employeService: EmployeService, private salaireService:SalaireService) {
  }
  ngOnInit():void {
    this.recupererDashdoard();
    this.recupererEmployes();
    this.recupererSalaires();


  }
  
  recupererDashdoard(): void{
    this.loading = true;

    this.dashdoardService.getDashboards().subscribe({
      next:(dashboard: Dashboard) => {
        this.dashboard = dashboard;
        this.loading = false;
      },
      error:() => {
      this.messageErreur = 'une erreur est subvenu lors du chargement';
      this.loading = false;
    }

  });
  }


recupererEmployes(): void{
    this.loading = true;

    this.employeService.getEmployes().subscribe({
      next:(employes:Employe[]) => {

        const triesParId = employes.sort((a,b)=> (b.id ?? 0) - (a.id ?? 0));

        this.employes = triesParId.slice(0,10);
        this.loading = false;
      },
      error:() => {
      this.messageErreur = 'une erreur est subvenu lors du chargement';
      this.loading = false;
    }

  });
}

  recupererSalaires(): void{
      this.loading = true;

      this.salaireService.getSalaires().subscribe({
        next:(salaires:Salaire[]) => {

          const triesParId = salaires.sort((a,b)=> (b.id ?? 0) - (a.id ?? 0));

          this.salaires = triesParId.slice(0,10);
          this.loading = false;
        },
        error:() => {
        this.messageErreurSalaire = 'une erreur est survenu lors du chargement';
        this.loading = false;
      }

    });
}



}
