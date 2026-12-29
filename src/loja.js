// O que o site só faz quando o servidor da loja responde: itens criados no painel, reserva de mesa e o
// Pixel / Google Analytics (só depois do consentimento).
import { ITENS } from './config.js';
import { trava, solta } from './motion/rolagem.js';

const dinheiro = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const cria = (tag, props = {}, ...filhos) => { const el = Object.assign(document.createElement(tag), props); el.append(...filhos); return el; };

/** Põe na lista completa os itens que o lojista criou no painel. Devolve true se entrou categoria nova. */
export function itensExtras(loja) {
  const lista = document.querySelector('.lista');
  const abas = document.querySelector('[data-abas]');
  if (!lista || !abas) return false;
  let nova = false;
  for (const [id, { extra, preco }] of Object.entries(loja.itens)) {
    if (!extra || ITENS.has(id)) continue;
    const valor = preco / 100;
    ITENS.set(id, { id, nome: extra.nome, valor, preco: dinheiro(valor), aPartir: false });
    let grupo = [...lista.querySelectorAll('[data-grupo]')].find((g) => g.querySelector('h3').textContent.toLowerCase() === extra.categoria.toLowerCase());
    if (!grupo) {
      const chave = `x-${id}`;
      grupo = cria('section', { className: 'lista__grupo', id: `lista-${chave}` }, cria('h3', { className: 'lista__titulo', textContent: extra.categoria }), cria('ul', { className: 'lista__itens' }));
      grupo.dataset.grupo = chave;
      lista.append(grupo);
      const aba = cria('button', { className: 'aba', type: 'button', textContent: extra.categoria });
      aba.dataset.aba = chave;
      abas.append(aba);
      nova = true;
    }
    const prato = cria('li', { className: 'prato prato--sem-foto' },
      cria('div', { className: 'prato__texto' },
        cria('h4', { className: 'prato__nome', textContent: extra.nome }),
        ...(extra.desc ? [cria('p', { className: 'prato__desc', textContent: extra.desc })] : []),
        cria('p', { className: 'prato__preco', textContent: dinheiro(valor) })));
    prato.dataset.item = id;
    grupo.querySelector('ul').append(prato);
  }
  return nova;
}

function reservas() {
  const abre = document.querySelector('[data-abre-reserva]');
  const janela = document.querySelector('[data-reserva]');
  const form = janela.querySelector('[data-reserva-form]');
  const nota = janela.querySelector('[data-reserva-nota]');
  abre.hidden = false;
  abre.addEventListener('click', () => { janela.showModal(); trava(); });
  janela.querySelector('[data-fecha-reserva]').addEventListener('click', () => janela.close());
  janela.addEventListener('close', solta);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    try {
      const r = await fetch('./api/reservas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...dados, pessoas: Number(dados.pessoas), quando: new Date(dados.quando).toISOString() }),
      });
      const resposta = await r.json();
      nota.textContent = r.ok ? 'Pedido de reserva enviado. A casa confirma pelo telefone.' : resposta.erro;
      if (r.ok) form.reset();
    } catch {
      nota.textContent = 'Sem conexão. Tente de novo.';
    }
  });
}

function rastreia({ pixelId, analyticsId }) {
  const script = (src) => document.head.append(cria('script', { src, async: true }));
  if (analyticsId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', analyticsId);
    script(`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`);
  }
  if (pixelId) {
    const fbq = function fbq(...args) { if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue.push(args); };
    Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] });
    window.fbq = window._fbq = fbq;
    fbq('init', pixelId);
    fbq('track', 'PageView');
    script('https://connect.facebook.net/en_US/fbevents.js');
  }
}

function consentimento(loja) {
  if (!loja.pixelId && !loja.analyticsId) return;
  const chave = 'reges-consentimento';
  let resposta = null;
  try { resposta = localStorage.getItem(chave); } catch { /* sem armazenamento: pergunta de novo */ }
  if (resposta === 'sim') rastreia(loja);
  if (resposta) return;
  const responde = (valor) => {
    try { localStorage.setItem(chave, valor); } catch { /* vale só nesta visita */ }
    faixa.remove();
    if (valor === 'sim') rastreia(loja);
  };
  const faixa = cria('aside', { className: 'consentimento' },
    cria('p', { textContent: 'Podemos usar cookies do Google e do Facebook para medir as visitas e os anúncios?' }),
    cria('div', {},
      cria('button', { type: 'button', textContent: 'Aceitar', onclick: () => responde('sim') }),
      cria('button', { type: 'button', textContent: 'Recusar', onclick: () => responde('nao') })));
  document.body.append(faixa);
}

export function iniciaExtras(loja) {
  if (loja.reservas) reservas();
  consentimento(loja);
}
