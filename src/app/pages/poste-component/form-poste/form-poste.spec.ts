import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPoste } from './form-poste';

describe('FormPoste', () => {
  let component: FormPoste;
  let fixture: ComponentFixture<FormPoste>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormPoste]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPoste);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
