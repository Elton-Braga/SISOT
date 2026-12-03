import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-solicitar-empenho-moeda',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './solicitar-empenho-moeda.html',
  styleUrl: './solicitar-empenho-moeda.css',
})
export class SolicitarEmpenhoMoeda {
  onImprimir(): void {
    window.print();
  }

  onEnviarParaAssinatura(): void {
    console.log('Enviar para assinatura');
  }

  onFechar(): void {
    console.log('Fechar');
  }
}
