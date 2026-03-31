import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditContrat } from './edit-contrat';

describe('EditContrat', () => {
  let component: EditContrat;
  let fixture: ComponentFixture<EditContrat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditContrat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditContrat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
