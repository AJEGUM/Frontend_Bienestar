import { TestBed } from '@angular/core/testing';

import { CrearContraseña } from './crear-contraseña';

describe('CrearContraseña', () => {
  let service: CrearContraseña;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrearContraseña);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
