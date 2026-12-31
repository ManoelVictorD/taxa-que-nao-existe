// relatorio.js - resumo em texto puro da conferência.

import { FRESCOR, ROTULOS_OPCAO } from './dados.js';
import { formatarData } from './regras.js';

const NIVEL = { grave: 'SINAL FORTE', atencao: 'CONFERIR', ok: 'A SEU FAVOR' };

export function montarRelatorio(entrada, resultado) {
  if (!resultado?.ok) return '';
  const linhas = [
    'TAXA QUE NÃO EXISTE - resumo da conferência',
    `Veredito: ${resultado.rotulo}`,
    `Canal: ${ROTULOS_OPCAO.canal[entrada.canal]}`,
    `Remetente: ${ROTULOS_OPCAO.remetente[entrada.remetente]}`,
    `O que pede: ${ROTULOS_OPCAO.pede[entrada.pede]}`,
    `Valor citado: ${ROTULOS_OPCAO.valor[entrada.valor]}`,
    `Urgência: ${ROTULOS_OPCAO.urgencia[entrada.urgencia]}`,
    `Situação: ${ROTULOS_OPCAO.jaPagou[entrada.jaPagou]}`,
    '',
    'Sinal por sinal:',
  ];
  for (const s of resultado.sinais) {
    linhas.push(`- [${NIVEL[s.nivel]}] ${s.titulo}: ${s.detalhe} [${s.fonte}; conferido em ${formatarData(s.dataFonte)}]`);
  }
  linhas.push('', 'Lista de conferência:');
  for (const item of resultado.listaConferencia) linhas.push(`- ${item}`);
  linhas.push('', 'Texto pronto para avisar a família:', resultado.textoPronto);
  linhas.push('', 'Roteiro:');
  resultado.roteiro.forEach((passo, i) => linhas.push(`${i + 1}. ${passo}`));
  if (resultado.blocoEscalada) {
    linhas.push('', 'Recuperação:');
    for (const p of resultado.blocoEscalada) linhas.push(`- ${p.titulo}: ${p.detalhe}`);
  }
  linhas.push(
    '',
    'Alertas:',
    ...resultado.alertas.map((a) => `- ${a}`),
    '',
    `Ferramenta educativa, sem vínculo com transportadora ou governo. Nunca pede código de rastreio, CPF ou senha. Regras conferidas em ${formatarData(FRESCOR.atualizadoEm)}.`,
  );
  return linhas.join('\n');
}
