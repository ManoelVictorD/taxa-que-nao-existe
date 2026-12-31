// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { montarResultado, montarVazio, montarErro, montarSalvos, montarCarregando } from '../src/ui.js';
import { avaliar } from '../src/lib/regras.js';

const base = {
  canal: 'sms', remetente: 'nome-parecido', pede: 'pix-taxa',
  valor: 'taxa-67', urgencia: 'ameaca-prazo', jaPagou: 'nao', remetenteTexto: '',
};

describe('estados da interface (A95)', () => {
  it('sucesso golpe: cartão, medidor e texto pronto', () => {
    const node = montarResultado(document, base, avaliar(base, '2026-12-31'));
    expect(node.dataset.estado).toBe('sucesso');
    expect(node.querySelector('.veredito-cartao.vale-vencido')).not.toBeNull();
    expect(node.textContent).toContain('GOLPE PROVÁVEL: NÃO PAGUE NEM CLIQUE');
    expect(node.querySelector('.fita-prazo').getAttribute('aria-label')).toContain('pontos de sinal');
    expect(node.querySelectorAll('.sinal-grave')).toHaveLength(2);
    expect(node.querySelector('.bloco-escalada')).toBeNull();
    expect(node.textContent).toContain('Texto pronto para avisar a família');
  });

  it('oficial, desconfie e já pagou têm cartão próprio', () => {
    const oficial = { ...base, remetente: 'canal-oficial', pede: 'nada', valor: 'sem-valor', urgencia: 'sem-pressa' };
    expect(montarResultado(document, oficial, avaliar(oficial)).querySelector('.vale-dentro')).not.toBeNull();
    const desconfie = { ...oficial, remetente: 'numero-desconhecido', pede: 'clicar-link', urgencia: 'sem-pressa' };
    expect(montarResultado(document, desconfie, avaliar(desconfie)).querySelector('.vale-confira')).not.toBeNull();
    const pagou = { ...base, jaPagou: 'pagou-pix' };
    const node = montarResultado(document, pagou, avaliar(pagou));
    expect(node.querySelector('.vale-promessa')).not.toBeNull();
    expect(node.querySelector('.bloco-escalada')).not.toBeNull();
    expect(node.textContent).toContain('MED');
  });

  it('vazio, erro, carregando e salvos', () => {
    expect(montarVazio(document).dataset.estado).toBe('vazio');
    expect(montarErro(document, ['x']).dataset.estado).toBe('erro');
    expect(montarCarregando(document).dataset.estado).toBe('carregando');
    expect(montarSalvos(document, []).dataset.estado).toBe('vazio');
    const onAbrir = vi.fn();
    const lista = montarSalvos(document, [{ id: '1', rotulo: 'Caso' }], { onAbrir });
    lista.querySelector('button').click();
    expect(onAbrir).toHaveBeenCalled();
  });

  it('ações do resultado chamam callbacks', () => {
    const onSalvar = vi.fn();
    const node = montarResultado(document, base, avaliar(base), { onSalvar });
    const botoes = [...node.querySelectorAll('button')];
    botoes.find((b) => b.textContent.includes('Salvar')).click();
    expect(onSalvar).toHaveBeenCalled();
  });
});

describe('callbacks restantes', () => {
  it('copiar, copiar texto, imprimir e apagar salvos', () => {
    const onCopiar = vi.fn();
    const onCopiarTexto = vi.fn();
    const onImprimir = vi.fn();
    const node = montarResultado(document, base, avaliar(base), { onCopiar, onCopiarTexto, onImprimir });
    const botoes = [...node.querySelectorAll('button')];
    botoes.find((b) => b.textContent === 'Copiar resumo').click();
    botoes.find((b) => b.textContent === 'Copiar texto pronto').click();
    botoes.find((b) => b.textContent === 'Imprimir / PDF').click();
    expect(onCopiar).toHaveBeenCalled();
    expect(onCopiarTexto).toHaveBeenCalled();
    expect(onImprimir).toHaveBeenCalled();
    const onApagar = vi.fn();
    const lista = montarSalvos(document, [{ id: '1', rotulo: 'Caso' }], { onApagar });
    [...lista.querySelectorAll('button')].find((b) => b.textContent === 'Apagar').click();
    expect(onApagar).toHaveBeenCalled();
  });
  it('sem callbacks não quebra', () => {
    const node = montarResultado(document, base, avaliar(base));
    for (const b of node.querySelectorAll('button')) b.click();
    expect(node.dataset.estado).toBe('sucesso');
  });
});
