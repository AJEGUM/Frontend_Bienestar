import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelCitasEnviadas } from './panel-citas-enviadas';

describe('PanelCitasEnviadas', () => {
  let component: PanelCitasEnviadas;
  let fixture: ComponentFixture<PanelCitasEnviadas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelCitasEnviadas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PanelCitasEnviadas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
