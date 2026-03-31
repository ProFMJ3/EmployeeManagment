import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailEmploye } from './detail-employe';

describe('DetailEmploye', () => {
  let component: DetailEmploye;
  let fixture: ComponentFixture<DetailEmploye>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailEmploye]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailEmploye);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
