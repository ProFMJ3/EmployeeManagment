import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDepartement } from './liste-departement';

describe('ListeDepartement', () => {
  let component: ListeDepartement;
  let fixture: ComponentFixture<ListeDepartement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeDepartement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDepartement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
