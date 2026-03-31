import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailConges } from './detail-conges';

describe('DetailConges', () => {
  let component: DetailConges;
  let fixture: ComponentFixture<DetailConges>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailConges]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailConges);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
