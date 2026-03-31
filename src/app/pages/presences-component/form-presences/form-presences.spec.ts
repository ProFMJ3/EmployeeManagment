import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPresences } from './form-presences';

describe('FormPresences', () => {
  let component: FormPresences;
  let fixture: ComponentFixture<FormPresences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormPresences]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPresences);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
