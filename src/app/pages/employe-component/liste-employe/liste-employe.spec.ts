import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeEmploye } from './liste-employe';

describe('ListeEmploye', () => {
  let component: ListeEmploye;
  let fixture: ComponentFixture<ListeEmploye>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeEmploye]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeEmploye);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
