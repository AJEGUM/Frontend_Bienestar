import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitasComite } from './citas-comite';

describe('CitasComite', () => {
  let component: CitasComite;
  let fixture: ComponentFixture<CitasComite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitasComite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitasComite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
