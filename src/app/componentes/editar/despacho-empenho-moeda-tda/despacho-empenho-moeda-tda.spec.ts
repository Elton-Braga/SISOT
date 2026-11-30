import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DespachoEmpenhoMoedaTDA } from './despacho-empenho-moeda-tda';

describe('DespachoEmpenhoMoedaTDA', () => {
  let component: DespachoEmpenhoMoedaTDA;
  let fixture: ComponentFixture<DespachoEmpenhoMoedaTDA>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DespachoEmpenhoMoedaTDA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DespachoEmpenhoMoedaTDA);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
