import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitasFinalizadas } from './citas-finalizadas';

describe('CitasFinalizadas', () => {
  let component: CitasFinalizadas;
  let fixture: ComponentFixture<CitasFinalizadas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitasFinalizadas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitasFinalizadas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
