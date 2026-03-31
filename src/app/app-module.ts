import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeaderComponent } from './header-component/header-component';
import { SidbarComponent } from './sidbar-component/sidbar-component';
import { FooterComponent } from './footer-component/footer-component';

import { DashboardComponent } from './dashboard-component/dashboard-component';
import { DepartementComponent } from './pages/departement-component/departement-component';
import { ListeDepartement } from './pages/departement-component/liste-departement/liste-departement';
import {provideHttpClient, withFetch} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import { AjouterDepartement } from './pages/departement-component/ajouter-departement/ajouter-departement';
import {DepartementService} from './services/departement-service';
import { DetailDepartement } from './pages/departement-component/detail-departement/detail-departement';
import { EditDepartement } from './pages/departement-component/edit-departement/edit-departement';
import { EmployeComponent } from './pages/employe-component/employe-component';
import { ListeEmploye } from './pages/employe-component/liste-employe/liste-employe';
import { DetailEmploye } from './pages/employe-component/detail-employe/detail-employe';
import { PosteComponent } from './pages/poste-component/poste-component';
import { FormEmploye } from './pages/employe-component/form-employe/form-employe';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DetailPoste } from './pages/poste-component/detail-poste/detail-poste';
import { FormPoste } from './pages/poste-component/form-poste/form-poste';
import { ListePoste } from './pages/poste-component/liste-poste/liste-poste';
import { ContratComponent } from './pages/contrat-component/contrat-component';
import { CongesComponent } from './pages/conges-component/conges-component';
import { PresencesComponent } from './pages/presences-component/presences-component';
import { SalaireComponent } from './pages/salaire-component/salaire-component';
import { ListeContrat } from './pages/contrat-component/liste-contrat/liste-contrat';
import { DetailContrat } from './pages/contrat-component/detail-contrat/detail-contrat';
import { ListeConges } from './pages/conges-component/liste-conges/liste-conges';
import { DetailConges } from './pages/conges-component/detail-conges/detail-conges';
import { AjoutContrat } from './pages/contrat-component/ajout-contrat/ajout-contrat';
import { FormSalaire } from './pages/salaire-component/form-salaire/form-salaire';
import { ListeSalaire } from './pages/salaire-component/liste-salaire/liste-salaire';
import { RouterModule } from '@angular/router';
import { DetailSalaire } from './pages/salaire-component/detail-salaire/detail-salaire';
import { EditContrat } from './pages/contrat-component/edit-contrat/edit-contrat';
import { ListePresences } from './pages/presences-component/liste-presences/liste-presences';
import { FormPresences } from './pages/presences-component/form-presences/form-presences';
import { DetailPresences } from './pages/presences-component/detail-presences/detail-presences';
import { FormConges } from './pages/conges-component/form-conges/form-conges';




@NgModule({
  declarations: [
    App,
    HeaderComponent,
    SidbarComponent,
    FooterComponent,
    DashboardComponent,
    DepartementComponent,
    ListeDepartement,
    AjouterDepartement,
    DetailDepartement,
    EditDepartement,
    EmployeComponent,
    ListeEmploye,
    DetailEmploye,
    PosteComponent,
    FormEmploye,
    DetailPoste,
    FormPoste,
    ListePoste,
    ContratComponent,
    CongesComponent,
    PresencesComponent,
    SalaireComponent,
    ListeContrat,
    DetailContrat,
    ListeConges,
    DetailConges,
    AjoutContrat,
    FormSalaire,
    ListeSalaire,
    DetailSalaire,
   
    EditContrat,
         ListePresences,
         FormPresences,
         DetailPresences,
         FormConges
   
 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    FontAwesomeModule,
    RouterModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    DepartementService
  ],
  bootstrap: [App]
})
export class AppModule { }
