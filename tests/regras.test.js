import { describe, it, expect } from 'vitest';
import { avaliar, validarEntrada, sinaisAplicaveis, dataValida, diasEntre, somarDias, formatarData, ROTULOS_VEREDITO } from '../src/lib/regras.js';
import { VALORES } from '../src/lib/dados.js';

const GOLPE = {
  canal: 'sms', remetente: 'nome-parecido', pede: 'pix-taxa',
  valor: 'taxa-67', urgencia: 'ameaca-prazo', jaPagou: 'nao', remetenteTexto: '',
};
const OFICIAL = {
  canal: 'email', remetente: 'canal-oficial', pede: 'nada',
  valor: 'sem-valor', urgencia: 'sem-pressa', jaPagou: 'nao', remetenteTexto: '',
};

describe('veredito', () => {
  it('golpe completo é golpe provável com sinais fortes', () => {
    const r = avaliar(GOLPE);
    expect(r.ok).toBe(true);
    expect(r.veredito).toBe('golpe-provavel');
    expect(r.pontos).toBeGreaterThanOrEqual(4);
    expect(r.sinais.some((s) => s.id === 'pix-taxa')).toBe(true);
    expect(r.textoPronto).toContain('MED');
  });
  it('canal oficial sem pedido não tem sinal forte', () => {
    const r = avaliar(OFICIAL);
    expect(r.veredito).toBe('parece-oficial');
    expect(r.pontos).toBe(0);
  });
  it('link de desconhecido desconfia', () => {
    const r = avaliar({ ...OFICIAL, remetente: 'numero-desconhecido', pede: 'clicar-link', urgencia: 'sem-pressa' });
    expect(r.veredito).toBe('desconfie');
  });
  it('já pagou segue roteiro de recuperação com MED', () => {
    const r = avaliar({ ...GOLPE, jaPagou: 'pagou-pix' });
    expect(r.veredito).toBe('ja-pagou');
    expect(r.roteiro.join(' ')).toContain('MED');
    expect(r.blocoEscalada.length).toBe(2);
  });
  it('passou dado segue roteiro de senhas', () => {
    const r = avaliar({ ...GOLPE, jaPagou: 'passou-dados' });
    expect(r.roteiro.join(' ')).toContain('senhas');
  });
  it('pede código é sinal forte', () => {
    const sinais = sinaisAplicaveis({ ...OFICIAL, pede: 'codigo' });
    expect(sinais[0].nivel).toBe('grave');
  });
  it('entrada incompleta reprova com erro legível', () => {
    const r = avaliar({ canal: 'sms' });
    expect(r.ok).toBe(false);
    expect(r.erros.length).toBeGreaterThan(0);
    expect(validarEntrada(null).length).toBe(1);
  });
});

describe('constantes', () => {
  it('valor da taxa falsa e rótulos', () => {
    expect(VALORES.taxaFalsaCentavos).toBe(6700);
    expect(ROTULOS_VEREDITO['golpe-provavel']).toContain('GOLPE');
  });
});

describe('datas', () => {
  it('valida, soma, difere e formata', () => {
    expect(dataValida('2026-12-31')).toBe(true);
    expect(dataValida('2026-02-30')).toBe(false);
    expect(dataValida('31/12/2026')).toBe(false);
    expect(somarDias('2026-12-26', 30)).toBe('2027-01-25');
    expect(diasEntre('2026-12-26', '2027-01-25')).toBe(30);
    expect(formatarData('2026-12-31')).toBe('31/12/2026');
    expect(formatarData('x')).toBe('');
    expect(somarDias('x', 1)).toBeNull();
    expect(diasEntre('x', '2026-12-31')).toBeNull();
  });
});

describe('ramos de data', () => {
  it('ano e mês fora da faixa', () => {
    expect(dataValida('1999-12-31')).toBe(false);
    expect(dataValida('2101-01-01')).toBe(false);
    expect(dataValida('2026-13-01')).toBe(false);
    expect(dataValida('2026-00-10')).toBe(false);
    expect(dataValida('2026-12-00')).toBe(false);
    expect(dataValida(20261231)).toBe(false);
  });
});
