import { TestBed } from '@angular/core/testing';

import { TipoDocumentos } from './tipo-documentos';

describe('TipoDocumentos', () => {
  let service: TipoDocumentos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TipoDocumentos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
