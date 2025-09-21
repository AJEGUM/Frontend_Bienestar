import { TestBed } from '@angular/core/testing';

import { Rol } from './roles';

describe('Rol', () => {
  let service: Rol;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Rol);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
