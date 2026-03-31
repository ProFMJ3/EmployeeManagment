import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutContrat } from './ajout-contrat';

describe('AjoutContrat', () => {
  let component: AjoutContrat;
  let fixture: ComponentFixture<AjoutContrat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjoutContrat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjoutContrat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
