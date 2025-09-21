import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitasRemitidas } from './citas-remitidas';

describe('CitasRemitidas', () => {
  let component: CitasRemitidas;
  let fixture: ComponentFixture<CitasRemitidas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitasRemitidas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitasRemitidas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
