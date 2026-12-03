import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DespachoParaPagamento } from './despacho-para-pagamento';

describe('DespachoParaPagamento', () => {
  let component: DespachoParaPagamento;
  let fixture: ComponentFixture<DespachoParaPagamento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DespachoParaPagamento]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DespachoParaPagamento);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
