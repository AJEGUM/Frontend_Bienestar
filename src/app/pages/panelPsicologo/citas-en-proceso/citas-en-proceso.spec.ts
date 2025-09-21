import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitasEnProceso } from './citas-en-proceso';

describe('CitasEnProceso', () => {
  let component: CitasEnProceso;
  let fixture: ComponentFixture<CitasEnProceso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitasEnProceso]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitasEnProceso);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
