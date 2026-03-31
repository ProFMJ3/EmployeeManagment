import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSalaire } from './form-salaire';

describe('FormSalaire', () => {
  let component: FormSalaire;
  let fixture: ComponentFixture<FormSalaire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormSalaire]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSalaire);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
