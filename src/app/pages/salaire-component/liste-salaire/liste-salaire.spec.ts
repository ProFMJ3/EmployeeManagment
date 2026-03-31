import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeSalaire } from './liste-salaire';

describe('ListeSalaire', () => {
  let component: ListeSalaire;
  let fixture: ComponentFixture<ListeSalaire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeSalaire]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeSalaire);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
