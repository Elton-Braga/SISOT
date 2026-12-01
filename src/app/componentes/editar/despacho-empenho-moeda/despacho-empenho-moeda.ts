import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

type EmpenhoTipo = 'moeda' | 'moeda-tda' | '';

interface Proprietario {
  nome: string;
  cpf: string;
}

/** Resultado devolvido para quem abriu a modal. */
export interface DespachoEmpenhoResult {
  enviado: boolean;
}

@Component({
  selector: 'app-despacho-empenho-moeda',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './despacho-empenho-moeda.html',
  styleUrl: './despacho-empenho-moeda.css',
})
export class DespachoEmpenhoMoeda {
  private readonly dialogRef = inject(MatDialogRef<DespachoEmpenhoMoeda>, {
    optional: true,
  });

  /* ---------------------------------------------------------
     SELEÇÃO
  --------------------------------------------------------- */
  empenhosRealizados: EmpenhoTipo = '';
  processoSeiEmpenho = '';

  /* ---------------------------------------------------------
     DADOS PREENCHIDOS AUTOMATICAMENTE
     (substituir pelos valores vindos do serviço / store)
  --------------------------------------------------------- */
  nomeImovel = 'Fazenda Boa Esperança';
  areaRegistrada = '1.234,5678 ha';
  municipio = 'Município';
  estado = 'UF';
  sr = 'SR-00';
  valorTotal = 'R$ 0,00';
  valorTda = 'R$ 0,00';
  valorBenfeitorias = 'R$ 0,00';

  proprietarios: Proprietario[] = [
    { nome: 'Nome do proprietário', cpf: '000.000.000-00' },
  ];

  /* ---------------------------------------------------------
     ESTADO DE ENVIO
  --------------------------------------------------------- */
  assinaturaEnviada = false;

  /* ---------------------------------------------------------
     GETTERS
  --------------------------------------------------------- */
  get mostraProcessoSei(): boolean {
    return (
      this.empenhosRealizados === 'moeda' ||
      this.empenhosRealizados === 'moeda-tda'
    );
  }

  /* ---------------------------------------------------------
     AÇÕES
  --------------------------------------------------------- */
  enviarParaAssinatura(): void {
    if (!this.empenhosRealizados || this.assinaturaEnviada) {
      return;
    }

    this.assinaturaEnviada = true;
    alert('Documento enviado para assinatura com sucesso!');
  }

  fechar(enviado = this.assinaturaEnviada): void {
    this.dialogRef?.close({ enviado } satisfies DespachoEmpenhoResult);
  }
}
