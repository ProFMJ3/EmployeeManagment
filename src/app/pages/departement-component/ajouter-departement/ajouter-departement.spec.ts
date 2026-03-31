import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterDepartement } from './ajouter-departement';

describe('AjouterDepartement', () => {
  let component: AjouterDepartement;
  let fixture: ComponentFixture<AjouterDepartement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjouterDepartement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjouterDepartement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
