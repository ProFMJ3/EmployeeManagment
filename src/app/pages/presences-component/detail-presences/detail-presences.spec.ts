import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailPresences } from './detail-presences';

describe('DetailPresences', () => {
  let component: DetailPresences;
  let fixture: ComponentFixture<DetailPresences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailPresences]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailPresences);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
