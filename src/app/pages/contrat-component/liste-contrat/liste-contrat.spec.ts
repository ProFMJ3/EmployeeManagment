import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeContrat } from './liste-contrat';

describe('ListeContrat', () => {
  let component: ListeContrat;
  let fixture: ComponentFixture<ListeContrat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeContrat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeContrat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
