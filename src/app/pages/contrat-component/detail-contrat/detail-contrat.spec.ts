import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailContrat } from './detail-contrat';

describe('DetailContrat', () => {
  let component: DetailContrat;
  let fixture: ComponentFixture<DetailContrat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailContrat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailContrat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
