import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListePresences } from './liste-presences';

describe('ListePresences', () => {
  let component: ListePresences;
  let fixture: ComponentFixture<ListePresences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListePresences]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListePresences);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
