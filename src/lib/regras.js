// regras.js - o motor de conferência do Taxa Que Não Existe.
// Funções puras, sem DOM e sem rede. Nunca pede código de rastreio,
// CPF nem senha.

import { REGRAS, OPCOES } from './dados.js';

export const ROTULOS_VEREDITO = {
  'golpe-provavel': 'GOLPE PROVÁVEL: NÃO PAGUE NEM CLIQUE',
  desconfie: 'DESCONFIE: CONFIRA NO CANAL OFICIAL ANTES DE QUALQUER COISA',
  'parece-oficial': 'SEM SINAL DE GOLPE, MAS CONFIRA NO CANAL OFICIAL',
  'ja-pagou': 'JÁ PAGOU OU PASSOU DADO: SIGA O ROTEIRO DE RECUPERAÇÃO AGORA',
};

export function dataValida(iso) {
  if (typeof iso !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return false;
  const ano = Number(m[1]);
  const mes = Number(m[2]);
  const dia = Number(m[3]);
  if (ano < 2000 || ano > 2100 || mes < 1 || mes > 12 || dia < 1 || dia > 31) return false;
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  return d.getUTCFullYear() === ano && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
}

export function diasEntre(deISO, ateISO) {
  if (!dataValida(deISO) || !dataValida(ateISO)) return null;
  const de = Date.parse(`${deISO}T00:00:00Z`);
  const ate = Date.parse(`${ateISO}T00:00:00Z`);
  return Math.round((ate - de) / 86400000);
}

export function somarDias(iso, dias) {
  if (!dataValida(iso) || !Number.isInteger(dias)) return null;
  const d = new Date(Date.parse(`${iso}T00:00:00Z`) + dias * 86400000);
  return d.toISOString().slice(0, 10);
}

export function formatarData(iso) {
  if (!dataValida(iso)) return '';
  return iso.split('-').reverse().join('/');
}

export function sinaisAplicaveis(entrada) {
  const sinais = [];
  const add = (id, nivel, peso, titulo, detalhe, regra) => {
    sinais.push({ id, nivel, peso, titulo, detalhe, fonte: REGRAS[regra].fonte, dataFonte: REGRAS[regra].dataFonte });
  };
  if (entrada.pede === 'pix-taxa') {
    add('pix-taxa', 'grave', 3, 'Pede Pix para liberar encomenda',
      'É o coração do golpe: taxa inventada cobrada via Pix para liberar entrega que não está presa.', 'golpeTaxa');
  }
  if (entrada.valor === 'taxa-67') {
    add('taxa-67', 'grave', 2, 'Valor perto de R$ 67',
      'O valor citado bate com o levantamento dos sites que imitavam os Correios em dezembro de 2026.', 'golpeTaxa');
  }
  if (entrada.pede === 'dados-pessoais' || entrada.pede === 'codigo') {
    add('pede-dado', 'grave', 3, 'Pede dado pessoal ou código',
      'Transportadora não precisa do seu CPF, senha ou código para entregar. Quem pede isso quer roubar a conta ou o dado.', 'golpeTaxa');
  }
  if (entrada.remetente === 'nome-parecido') {
    add('nome-parecido', 'atencao', 2, 'Remetente imita a transportadora',
      'Nome parecido, endereço estranho ou perfil novo são a fantasia do golpe.', 'golpeTaxa');
  }
  if (entrada.remetente === 'numero-desconhecido') {
    add('desconhecido', 'atencao', 1, 'Remetente desconhecido',
      'Mensagem de entrega vinda de número ou endereço que você não reconhece merece conferência fora dela.', 'canalOficial');
  }
  if (entrada.urgencia === 'ameaca-prazo') {
    add('urgencia', 'atencao', 2, 'Pressa com ameaça de prazo',
      'Urgência para pagar hoje, sem pensar, é técnica de golpe. Encomenda de verdade não some por falta de taxa inventada.', 'volumeFraude');
  }
  if (entrada.pede === 'clicar-link') {
    add('link', 'atencao', 1, 'Pede para clicar em link',
      'Link de mensagem leva para página imitada. Rastreie digitando o canal oficial por conta própria.', 'canalOficial');
  }
  if (entrada.remetente === 'canal-oficial' && entrada.pede === 'nada') {
    add('oficial', 'ok', 0, 'Canal oficial e sem pedido',
      'Você abriu o canal oficial e a mensagem não pede pagamento nem dado: é o caminho certo de conferência.', 'canalOficial');
  }
  return sinais;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object') return ['Conte como a mensagem chegou.'];
  for (const campo of Object.keys(OPCOES)) {
    if (!OPCOES[campo].includes(entrada[campo])) {
      erros.push(`Responda o item ${campo} para conferir.`);
    }
  }
  return erros;
}

export function avaliar(entrada, hojeISO = '2026-12-31') {
  const erros = validarEntrada(entrada);
  if (erros.length > 0) return { ok: false, erros };
  const sinais = sinaisAplicaveis(entrada);
  const pontos = sinais.reduce((soma, s) => soma + s.peso, 0);
  let veredito;
  if (entrada.jaPagou !== 'nao') veredito = 'ja-pagou';
  else if (pontos >= 4) veredito = 'golpe-provavel';
  else if (pontos >= 2) veredito = 'desconfie';
  else veredito = 'parece-oficial';

  const listaConferencia = [
    'Não pague, não clique e não responda à mensagem.',
    'Abra o canal oficial da transportadora digitando o endereço por conta própria, sem usar o link recebido.',
    'Confira o rastreio só lá dentro. Se houver cobrança real, ela aparece no canal oficial.',
    'Guarde a mensagem, o remetente e qualquer comprovante, sem apagar.',
  ];
  const roteiro = entrada.jaPagou === 'pagou-pix'
    ? [
        'Ligue para o seu banco agora e peça a abertura do MED, o mecanismo especial de devolução do Pix.',
        'Informe valor, data, hora e chave de destino do comprovante.',
        'Registre boletim de ocorrência com a mensagem e o comprovante guardados.',
        'Avise a família: o mesmo golpe circula com a mesma taxa.',
      ]
    : entrada.jaPagou === 'passou-dados'
      ? [
          'Troque as senhas das contas importantes e ative a verificação em duas etapas.',
          'Vigie extrato, faturas e cadastros novos no seu nome.',
          'Registre boletim de ocorrência com a mensagem guardada.',
          'Avise a família: dado roubado vira novo golpe.',
        ]
      : [
          'Ignore a mensagem e não clique no link.',
          'Confira a encomenda no canal oficial digitado por conta própria.',
          'Denuncie e bloqueie o remetente no aplicativo onde chegou.',
          'Avise a família com o texto pronto abaixo.',
        ];
  const textoPronto = 'Aviso de golpe: está circulando mensagem imitando transportadora cobrando '
    + 'taxa de cerca de R$ 67 via Pix para liberar encomenda. Não pague, não clique e não passe '
    + 'dado nenhum. Confira o rastreio só no canal oficial, digitado por conta própria. '
    + 'Quem já pagou deve falar com o banco na hora e pedir o MED do Pix.';
  const alertas = [
    'Esta conferência é educativa e local: ela não rastreia encomenda nem confirma cobrança real.',
    'Nunca informe código de rastreio, CPF ou senha nesta página: ela não pede nenhum dos três.',
  ];
  const blocoEscalada = entrada.jaPagou !== 'nao'
    ? [
        { titulo: 'Banco e MED do Pix', detalhe: REGRAS.jaPagou.fonte, fonte: REGRAS.jaPagou.fonte, dataFonte: REGRAS.jaPagou.dataFonte },
        { titulo: 'Dado exposto', detalhe: REGRAS.dadosExpostos.fonte, fonte: REGRAS.dadosExpostos.fonte, dataFonte: REGRAS.dadosExpostos.dataFonte },
      ]
    : null;
  return {
    ok: true,
    veredito,
    rotulo: ROTULOS_VEREDITO[veredito],
    pontos,
    sinais,
    listaConferencia,
    roteiro,
    textoPronto,
    alertas,
    blocoEscalada,
    hoje: hojeISO,
  };
}
