
import { faHome, faUsers, faUser, faLayerGroup, faMapPin, faBuilding, faBriefcase, faClock, faCalendarDays, faFileContract, faMoneyBill} from './../../../node_modules/@fortawesome/free-solid-svg-icons';
import { Component } from '@angular/core';


@Component({
  selector: 'app-sidbar-component',
  standalone: false,
  templateUrl: './sidbar-component.html',
  styleUrl: './sidbar-component.scss',
})
export class SidbarComponent {
  faUser= faUser;
  faHome=faHome;
  faUsers=faUsers;  
  faBuilding = faBuilding;
  faBriefcase = faBriefcase;
  faClock= faClock;
  faCalendarDays=faCalendarDays;
  faFileContract=faFileContract;
  faMoney= faMoneyBill;


  



}
