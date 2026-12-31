// golden.test.js - textos exatos que a pessoa lê.
import { describe, it, expect } from 'vitest';
import { avaliar, validarEntrada } from '../src/lib/regras.js';
import { montarRelatorio } from '../src/lib/relatorio.js';

const base = {
  canal: 'sms', remetente: 'nome-parecido', pede: 'pix-taxa',
  valor: 'taxa-67', urgencia: 'ameaca-prazo', jaPagou: 'nao', remetenteTexto: '',
};

describe('golden: golpe completo', () => {
  const r = avaliar(base, '2026-12-31');
  it('veredito e sinais exatos', () => {
    expect(r.rotulo).toBe('GOLPE PROVÁVEL: NÃO PAGUE NEM CLIQUE');
    expect(r.sinais.map((s) => s.id)).toEqual(['pix-taxa', 'taxa-67', 'nome-parecido', 'urgencia']);
    expect(r.sinais[0].fonte).toContain('A Gazeta');
  });
  it('texto pronto exato', () => {
    expect(r.textoPronto).toContain('cerca de R$ 67 via Pix');
    expect(r.textoPronto).toContain('MED do Pix');
  });
  it('relatório cita veredito e fonte', () => {
    const rel = montarRelatorio(base, r);
    expect(rel).toContain('TAXA QUE NÃO EXISTE');
    expect(rel).toContain('GOLPE PROVÁVEL');
    expect(rel).toContain('A Gazeta');
  });
});

describe('golden: outros vereditos', () => {
  it('oficial sem pedido', () => {
    const r = avaliar({ ...base, remetente: 'canal-oficial', pede: 'nada', valor: 'sem-valor', urgencia: 'sem-pressa' });
    expect(r.rotulo).toBe('SEM SINAL DE GOLPE, MAS CONFIRA NO CANAL OFICIAL');
  });
  it('já pagou', () => {
    const r = avaliar({ ...base, jaPagou: 'pagou-pix' });
    expect(r.rotulo).toContain('ROTEIRO DE RECUPERAÇÃO');
  });
  it('entrada inválida', () => {
    expect(validarEntrada({}).length).toBe(6);
    expect(avaliar({}).ok).toBe(false);
    expect(montarRelatorio(base, { ok: false })).toBe('');
  });
});
