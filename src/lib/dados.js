// dados.js - fatos, fontes e validade do Taxa Que Não Existe.
// Cada regra carrega fonte e data. `validoAte` é a marca de frescor:
// o teste de frescor FALHA quando a data passa. Número que a fonte
// não publica não é inventado.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const VALORES = {
  taxaFalsaCentavos: 6700,
};

export const REGRAS = {
  golpeTaxa: {
    fonte: 'A Gazeta, levantamento de dezembro/2026: sites imitando os Correios cobravam cerca de R$ 67 via Pix para liberar encomenda, com roubo de dado pessoal de quem pagava',
    dataFonte: '2026-12-20',
  },
  volumeFraude: {
    fonte: 'Serasa Experian: 50,3 mil tentativas de fraude no comércio eletrônico de 1º a 14/11/2026, no aquecimento das compras de fim de ano',
    dataFonte: '2026-11-14',
  },
  canalOficial: {
    fonte: 'Regra prática de conferência: rastreio e qualquer cobrança de entrega se conferem no canal oficial da transportadora, digitado por conta própria, nunca pelo link da mensagem recebida',
    dataFonte: '2026-12-31',
  },
  jaPagou: {
    fonte: 'Roteiro de recuperação: quem pagou via Pix deve falar com o banco na hora e pedir a abertura do MED, o mecanismo especial de devolução do Pix, guardando comprovante, chave de destino e as mensagens recebidas',
    dataFonte: '2026-12-31',
  },
  dadosExpostos: {
    fonte: 'Quem passou dado pessoal ou código deve trocar senhas, ativar verificação em duas etapas e vigiar contas e cadastros, porque o dado roubado é usado em novos golpes',
    dataFonte: '2026-12-31',
  },
};

export const OPCOES = {
  canal: ['sms', 'whatsapp', 'email', 'rede-social', 'ligacao'],
  remetente: ['numero-desconhecido', 'nome-parecido', 'canal-oficial'],
  pede: ['pix-taxa', 'dados-pessoais', 'codigo', 'clicar-link', 'nada'],
  valor: ['taxa-67', 'outro-valor', 'sem-valor'],
  urgencia: ['ameaca-prazo', 'sem-pressa'],
  jaPagou: ['nao', 'pagou-pix', 'passou-dados'],
};

export const ROTULOS_OPCAO = {
  canal: {
    sms: 'SMS no celular',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    'rede-social': 'Rede social ou anúncio',
    ligacao: 'Ligação telefônica',
  },
  remetente: {
    'numero-desconhecido': 'Número ou endereço desconhecido',
    'nome-parecido': 'Nome parecido com o da transportadora',
    'canal-oficial': 'Canal oficial que eu mesmo abri',
  },
  pede: {
    'pix-taxa': 'Pagar taxa via Pix para liberar a encomenda',
    'dados-pessoais': 'Passar CPF, senha ou dado do cartão',
    codigo: 'Informar código recebido por SMS ou aplicativo',
    'clicar-link': 'Clicar em link para rastrear ou confirmar',
    nada: 'Não pede nada, só avisa',
  },
  valor: {
    'taxa-67': 'Cerca de R$ 67',
    'outro-valor': 'Outro valor',
    'sem-valor': 'Sem valor citado',
  },
  urgencia: {
    'ameaca-prazo': 'Ameaça prazo: paga hoje ou a encomenda volta',
    'sem-pressa': 'Sem pressa nem ameaça',
  },
  jaPagou: {
    nao: 'Ainda não paguei nem passei dado',
    'pagou-pix': 'Já paguei via Pix',
    'passou-dados': 'Já passei dado pessoal ou código',
  },
};
