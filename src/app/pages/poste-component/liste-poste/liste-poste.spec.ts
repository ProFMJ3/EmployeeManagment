import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListePoste } from './liste-poste';

describe('ListePoste', () => {
  let component: ListePoste;
  let fixture: ComponentFixture<ListePoste>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListePoste]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListePoste);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
