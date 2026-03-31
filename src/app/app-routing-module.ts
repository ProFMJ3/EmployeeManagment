import { ListeEmploye } from './pages/employe-component/liste-employe/liste-employe';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListeDepartement } from './pages/departement-component/liste-departement/liste-departement';
import { DashboardComponent} from './dashboard-component/dashboard-component';
import { AjouterDepartement} from './pages/departement-component/ajouter-departement/ajouter-departement';
import { DetailDepartement } from './pages/departement-component/detail-departement/detail-departement';
import { EditDepartement } from './pages/departement-component/edit-departement/edit-departement';
import { PosteComponent } from './pages/poste-component/poste-component';
import { DetailEmploye } from './pages/employe-component/detail-employe/detail-employe';
import { FormEmploye } from './pages/employe-component/form-employe/form-employe';
import { DepartementComponent } from './pages/departement-component/departement-component';
import { FormPoste } from './pages/poste-component/form-poste/form-poste';
import { DetailPoste } from './pages/poste-component/detail-poste/detail-poste';
import { ContratComponent } from './pages/contrat-component/contrat-component';
import { DetailContrat } from './pages/contrat-component/detail-contrat/detail-contrat';
import { PresencesComponent } from './pages/presences-component/presences-component';
import { SalaireComponent } from './pages/salaire-component/salaire-component';
import { CongesComponent } from './pages/conges-component/conges-component';
import { AjoutContrat } from './pages/contrat-component/ajout-contrat/ajout-contrat';
import { DetailSalaire } from './pages/salaire-component/detail-salaire/detail-salaire';
import { FormSalaire } from './pages/salaire-component/form-salaire/form-salaire';
import { FormConges } from './pages/conges-component/form-conges/form-conges';
import { DetailConges } from './pages/conges-component/detail-conges/detail-conges';
import { DetailPresences } from './pages/presences-component/detail-presences/detail-presences';
import { FormPresences } from './pages/presences-component/form-presences/form-presences';



const routes: Routes = [
  {path:"liste-departements", component: ListeDepartement},
  {path:"departement", component: DepartementComponent},

  {path:"ajouter-departement", component: AjouterDepartement},
  {path:"liste-departements/:id", component: DetailDepartement},
  {path:"edit-departement/:id", component: EditDepartement},
  {path:"liste-employe", component: ListeEmploye},
  {path:"liste-employe/:id", component: DetailEmploye},
  {path:"form-employe/ajout", component: FormEmploye},
  {path:"form-employe/edit/:id", component: FormEmploye},
  
  {path:"poste", component: PosteComponent},
  {path:"form-poste/edit/:id", component: FormPoste},
  {path:"poste/:id", component: DetailPoste},
  {path:"contrat", component : ContratComponent},
  {path:"contrat/:id", component : DetailContrat},
  {path:"contrat/edit/:id", component : AjoutContrat},

  //Présence
  {path:"presence", component : PresencesComponent},
  {path:"presence/:id", component : DetailPresences},
  {path: "presence/ajout", component : FormPresences},
  {path: "presence/edit/:id", component : FormPresences},



  {path:"salaire", component : SalaireComponent},
  {path:"salaire/:id", component: DetailSalaire},
  {path:"salaire/ajout", component: FormSalaire},
  {path:"salaire/edit/:id", component: FormSalaire},

  //conges
  {path:"conge", component : CongesComponent},
  {path:"conge/ajout", component : FormConges},
  {path:"conge/edit/:id", component : FormConges},
  {path:"conge/:id", component : DetailConges},

  


  {path:"", component: DashboardComponent},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
