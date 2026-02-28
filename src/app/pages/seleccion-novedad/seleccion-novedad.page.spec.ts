import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SeleccionNovedadPage } from './seleccion-novedad.page';

describe('SeleccionNovedadPage', () => {
  let component: SeleccionNovedadPage;
  let fixture: ComponentFixture<SeleccionNovedadPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SeleccionNovedadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
