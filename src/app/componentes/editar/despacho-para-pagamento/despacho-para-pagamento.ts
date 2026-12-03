import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface LinhaPagamento {
  beneficiario: string;
  cpf: string;
  natureza: string;
  valor: string;
  banco: string;
  codBanco: string;
  agencia: string;
  conta: string;
}

@Component({
  selector: 'app-despacho-para-pagamento',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './despacho-para-pagamento.html',
  styleUrl: './despacho-para-pagamento.css',
})
export class DespachoParaPagamento {
  /* ---- Dados do despacho ---- */
  remetente = 'Coordenação-Geral de Obtenção de Terras — DEO/INCRA';
  processoSei = '54000.012345/2024-67';
  destinatario = 'Coordenação-Geral de Administração e Finanças';
  emCopia = 'Divisão de Assentamentos';
  notaEmpenho = '2024NE000123';
  nomeImovel = 'Fazenda Boa Esperança';
  municipioEstado = 'Uberlândia/MG';

  /* ---- Linhas da tabela ---- */
  linhas = signal<LinhaPagamento[]>([this.linhaVazia()]);

  adicionarLinha(): void {
    this.linhas.update((l) => [...l, this.linhaVazia()]);
  }

  atualizarLinha(
    index: number,
    campo: keyof LinhaPagamento,
    valor: string,
  ): void {
    this.linhas.update((linhas) =>
      linhas.map((l, i) => (i === index ? { ...l, [campo]: valor } : l)),
    );
  }

  /* ---- Ações ---- */
  onEnviarParaAssinatura(): void {
    console.log('Enviar para assinatura', this.linhas());
  }

  onImprimir(): void {
    window.print();
  }

  onFechar(): void {
    // TODO: emitir evento / fechar modal
  }

  private linhaVazia(): LinhaPagamento {
    return {
      beneficiario: '',
      cpf: '',
      natureza: '',
      valor: '',
      banco: '',
      codBanco: '',
      agencia: '',
      conta: '',
    };
  }
}
