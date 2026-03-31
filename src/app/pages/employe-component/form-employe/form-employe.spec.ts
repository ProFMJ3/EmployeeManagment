import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEmploye } from './form-employe';

describe('FormEmploye', () => {
  let component: FormEmploye;
  let fixture: ComponentFixture<FormEmploye>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormEmploye]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEmploye);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
