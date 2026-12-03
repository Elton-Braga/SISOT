import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitarEmpenhoMoeda } from './solicitar-empenho-moeda';

describe('SolicitarEmpenhoMoeda', () => {
  let component: SolicitarEmpenhoMoeda;
  let fixture: ComponentFixture<SolicitarEmpenhoMoeda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitarEmpenhoMoeda]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitarEmpenhoMoeda);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
