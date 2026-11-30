import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DespachoEmpenhoMoeda } from './despacho-empenho-moeda';

describe('DespachoEmpenhoMoeda', () => {
  let component: DespachoEmpenhoMoeda;
  let fixture: ComponentFixture<DespachoEmpenhoMoeda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DespachoEmpenhoMoeda]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DespachoEmpenhoMoeda);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
