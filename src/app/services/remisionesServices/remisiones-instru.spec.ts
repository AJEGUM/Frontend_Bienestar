import { TestBed } from '@angular/core/testing';

import { RemisionService } from './remisiones-instru';

describe('RemisionesInstru', () => {
  let service: RemisionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RemisionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
