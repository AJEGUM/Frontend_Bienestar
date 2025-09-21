import { TestBed } from '@angular/core/testing';

import { CitasAsignadas } from './citas-asignadas';

describe('CitasAsignadas', () => {
  let service: CitasAsignadas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CitasAsignadas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
