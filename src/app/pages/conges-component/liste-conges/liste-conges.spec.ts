import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeConges } from './liste-conges';

describe('ListeConges', () => {
  let component: ListeConges;
  let fixture: ComponentFixture<ListeConges>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeConges]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeConges);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
