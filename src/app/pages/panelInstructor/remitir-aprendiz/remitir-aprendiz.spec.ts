import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemitirAprendiz } from './remitir-aprendiz';

describe('RemitirAprendiz', () => {
  let component: RemitirAprendiz;
  let fixture: ComponentFixture<RemitirAprendiz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemitirAprendiz]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemitirAprendiz);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
