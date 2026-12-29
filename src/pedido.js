// Abas do cardápio completo. O site é a vitrine da casa: os pedidos são feitos no Partiu Pedido (MARCA.pedido).
import { ITENS, CARDAPIO } from './config.js';
import { pede } from './motion/rolagem.js';
import { iniciaExtras, itensExtras } from './loja.js';

const dinheiro = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const cria = (tag, classe, texto) => Object.assign(document.createElement(tag), { className: classe ?? '', textContent: texto ?? '' });

// Com o servidor da loja (painel/server.js) no mesmo endereço, o cardápio mostra os preços e as faltas do painel.
// Em hospedagem só de arquivos, fica o que foi escrito no build.
async function leLoja() {
  try {
    const r = await fetch('./api/loja', { cache: 'no-store' });
    return r.ok && r.headers.get('content-type')?.includes('json') ? await r.json() : null;
  } catch {
    return null;
  }
}

function aplicaNoCardapio(loja) {
  for (const [id, ajuste] of Object.entries(loja.itens)) {
    const item = ITENS.get(id);
    if (!item) continue;
    item.falta = !ajuste.disponivel;
    const valor = ajuste.preco / 100;
    const mudou = valor !== item.valor || ajuste.cheio !== ajuste.preco;
    item.valor = valor;
    for (const prato of document.querySelectorAll(`.prato[data-item="${id}"]`)) {
      const preco = prato.querySelector('.prato__preco');
      if (mudou) item.preco = `${item.aPartir ? 'A partir de ' : ''}${dinheiro(valor)}`;
      preco.textContent = item.falta ? 'Em falta hoje' : item.preco;
      if (!item.falta && ajuste.cheio > ajuste.preco) preco.prepend(cria('s', 'prato__cheio', dinheiro(ajuste.cheio / 100)), ' ');
    }
  }
  // o preço também aparece na fila de itens de cada painel
  for (const categoria of CARDAPIO) {
    for (const pilula of document.querySelectorAll(`[data-painel="${categoria.id}"] .pilula`)) {
      const item = ITENS.get(categoria.itens[pilula.dataset.indice]?.id);
      if (item) pilula.querySelector('small').textContent = item.falta ? 'Em falta' : item.preco;
    }
  }
}

function iniciaAbas() {
  const abas = [...document.querySelectorAll('[data-aba]')];
  const grupos = [...document.querySelectorAll('[data-grupo]')];
  const mostra = (id) => {
    abas.forEach((a) => a.setAttribute('aria-pressed', String(a.dataset.aba === id)));
    grupos.forEach((g) => { g.hidden = g.dataset.grupo !== id; });
    pede();
  };
  abas.forEach((a) => { a.onclick = () => mostra(a.dataset.aba); });
  if (abas.length) mostra(abas[0].dataset.aba);
}

export function iniciaPedido() {
  iniciaAbas();
  leLoja().then((loja) => {
    if (!loja) return;
    if (itensExtras(loja)) iniciaAbas();
    aplicaNoCardapio(loja);
    iniciaExtras(loja);
  });
}
