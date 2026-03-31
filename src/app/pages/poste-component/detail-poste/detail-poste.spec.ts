import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailPoste } from './detail-poste';

describe('DetailPoste', () => {
  let component: DetailPoste;
  let fixture: ComponentFixture<DetailPoste>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailPoste]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailPoste);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
