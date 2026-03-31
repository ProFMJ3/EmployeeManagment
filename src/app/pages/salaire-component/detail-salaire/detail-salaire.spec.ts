import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailSalaire } from './detail-salaire';

describe('DetailSalaire', () => {
  let component: DetailSalaire;
  let fixture: ComponentFixture<DetailSalaire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailSalaire]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailSalaire);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
