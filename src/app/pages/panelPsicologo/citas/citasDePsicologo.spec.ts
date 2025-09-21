import { ComponentFixture, TestBed } from '@angular/core/testing';

import { citasDePsicologo } from './citasDePsicologo';

describe('Citas', () => {
  let component: citasDePsicologo;
  let fixture: ComponentFixture<citasDePsicologo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [citasDePsicologo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(citasDePsicologo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
