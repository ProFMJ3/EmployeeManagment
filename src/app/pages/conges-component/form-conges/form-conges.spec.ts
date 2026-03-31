import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormConges } from './form-conges';

describe('FormConges', () => {
  let component: FormConges;
  let fixture: ComponentFixture<FormConges>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormConges]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormConges);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
