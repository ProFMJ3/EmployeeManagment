import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailDepartement } from './detail-departement';

describe('DetailDepartement', () => {
  let component: DetailDepartement;
  let fixture: ComponentFixture<DetailDepartement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailDepartement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailDepartement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
