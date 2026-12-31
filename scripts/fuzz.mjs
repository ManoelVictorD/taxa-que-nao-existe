// fuzz.mjs - fuzzing das funções puras (baseline A46), seed fixo.
// Invariantes: entrada qualquer nunca lança exceção; já pagou sempre
// gera escalada de recuperação; golpe provável exige pontos altos;
// importação malformada nunca quebra.

import { avaliar } from '../src/lib/regras.js';
import { normalizarEntrada } from '../src/lib/validators.js';
import { importarCasos as importar } from '../src/lib/store.js';

let seed = 20261231;
function aleatorio() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
const escolher = (lista) => lista[Math.floor(aleatorio() * lista.length)];

const ITERACOES = 4000;

for (let i = 0; i < ITERACOES; i++) {
  const entrada = {
    canal: escolher(['sms', 'whatsapp', 'email', 'rede-social', 'ligacao', '', null]),
    remetente: escolher(['numero-desconhecido', 'nome-parecido', 'canal-oficial', 'x']),
    pede: escolher(['pix-taxa', 'dados-pessoais', 'codigo', 'clicar-link', 'nada', '']),
    valor: escolher(['taxa-67', 'outro-valor', 'sem-valor', 'x']),
    urgencia: escolher(['ameaca-prazo', 'sem-pressa', '']),
    jaPagou: escolher(['nao', 'pagou-pix', 'passou-dados', 'x']),
    remetenteTexto: escolher(['', '<img onerror>', 'x'.repeat(80), null]),
  };
  const r = avaliar(entrada, '2026-12-31');
  if (r.ok) {
    if (entrada.jaPagou !== 'nao' && r.veredito !== 'ja-pagou') {
      throw new Error('invariante: já pagou sem veredito de recuperação');
    }
    if (entrada.jaPagou !== 'nao' && !r.blocoEscalada) throw new Error('invariante: já pagou sem escalada');
    if (entrada.jaPagou === 'nao' && r.blocoEscalada) throw new Error('invariante: escalada sem já pagou');
    if (r.veredito === 'golpe-provavel' && r.pontos < 4) throw new Error('invariante: golpe provável com poucos pontos');
    if (!r.textoPronto.includes('R$ 67')) throw new Error('invariante: texto pronto ausente');
  }
  normalizarEntrada(entrada);
  importar(JSON.stringify({ app: 'taxa-que-nao-existe', casos: [{ entrada }] }));
  importar(escolher(['', 'lixo', '{}', '[]', null]));
}

console.log(`Fuzz OK: ${ITERACOES} iterações, invariantes mantidas.`);
