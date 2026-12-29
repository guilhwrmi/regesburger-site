// Tudo o que é da marca. O vite.config.js usa este arquivo para montar o HTML (src/marca/paineis.js) e o site usa o
// mesmo arquivo para trocar a cena e montar o cardápio completo.
// Nomes, descrições e preços vêm SÓ de src/dados/menu.json (cópia do cardápio da casa): nunca escreva um aqui.
import MENU from './dados/menu.json' with { type: 'json' };

export const MARCA = {
  nome: 'Reges',
  razao: 'Reges Burguer',
  endereco: 'Av. Rio Branco, 1657, sala 3 - Ana Rech',
  cidade: 'Caxias do Sul/RS',
  horario: 'terça a sábado 18h às 23h',
  almoco: 'sexta e sábado 11h às 13h30',
  telefone: '54 99376-3151',
  instagram: '@regesburguer',
  pedido: 'https://www.partiupedido.com.br/menu-reges-burguer', // todo "Pedir" do site leva para cá
  whatsapp: 'https://wa.me/5554993763151',
};

// —— o cardápio inteiro, na ordem em que aparece no site ——
const ORDEM = ['lancamentos', 'burguer', 'xis', 'entradas', 'bauru-individual', 'baurus', 'tabuas', 'carnes-na-pedra', 'files', 'pratos-executivos',
  'sobremesa', 'bebidas', 'sucos', 'cervejas', 'feirinha-do-reges'];
// só espaços e quebras de linha mudam; a grafia é a da casa
const linhas = (texto) => texto.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
const umaLinha = (texto) => texto.replace(/\s+/g, ' ').trim();
const preco = (texto) => umaLinha(texto.replace(/(de)(R\$)/, '$1 $2'));

export const CATEGORIAS = ORDEM.map((id) => {
  const c = MENU.find((m) => m.id === id);
  return {
    id,
    titulo: c.cat,
    itens: c.items.map((i) => ({
      id: i.id,
      nome: i.nome,
      desc: linhas(i.desc),
      preco: preco(i.preco),
      valor: Number(/R\$\s*([\d.]+,\d{2})/.exec(i.preco)[1].replace(/\./g, '').replace(',', '.')),
      aPartir: /a partir de/i.test(i.preco),
      foto: i.img ? `./img/menu/${i.id}.webp` : '',
    })),
  };
});
export const ITENS = new Map(CATEGORIAS.flatMap((c) => c.itens.map((i) => [i.id, i])));

// —— os painéis ——
// As sete peças soltas de cada cena (public/img/pecas/<nome>.webp); as vagas 2 e 7 são as desfocadas.
const P = (texto) => texto.split(' ');
const BURGUER = {
  'burguer-mamma-mia': [['lançamento', '170g de hambúrguer'], P('carne tomate-cereja pao mussarela manjericao tomate-cereja manjericao')],
  abacalone: [['170g de hambúrguer', 'provolone tostado'], P('abacaxi provolone pao bacon carne provolone abacaxi')],
  baconzolla: [['170g de hambúrguer', 'bacon caramelizado'], P('bacon gorgonzola pao rucula carne gorgonzola bacon')],
  'burguer-brie': [['lançamento', '170g de hambúrguer'], P('brie alface pao framboesa carne brie framboesa')],
  'burguer-provocaxi': [['lançamento', '170g de hambúrguer'], P('abacaxi gorgonzola pao provolone carne bacon abacaxi')],
  'onion-bbq': [['170g de hambúrguer', 'molho barbecue'], P('anel barbecue pao bacon carne cheddar anel')],
  sasa: [['170g de hambúrguer', 'molho especial'], P('cheddar picles pao cebola-roxa carne alface picles')],
  veggie: [['molho aioli', 'aipim com cogumelo'], P('cogumelo alface pao picles mussarela cogumelo alface')],
  'burguer-da-casa': [['180g de hambúrguer', 'maionese caseira'], P('bacon rucula cebola-caramelizada cheddar carne alface pao')],
  'burguer-duplo': [['2 hambúrgueres de 180g', 'cheddar'], P('carne cheddar pao cheddar carne cheddar carne')],
  'burguer-pao-carne-e-queijo': [['180g de hambúrguer', 'cheddar'], P('carne cheddar pao cheddar carne pao cheddar')],
  'burguer-porcatio-de-la-porquera': [['180g de carne de porco', 'bacon'], P('bacon cebola-caramelizada pao cheddar carne cheddar bacon')],
  'burguer-galinha-empanadinha': [['lançamento', 'peito de frango empanado'], P('frango-empanado alface pao tomate cheddar bacon tomate')],
  'burguer-queijo-empanado': [['180g de hambúrguer', 'queijo empanado'], P('queijo-empanado alface pao tomate carne cheddar tomate')],
};
const XIS = {
  'xis-galinhao': [['3 queijos', 'bacon'], P('frango bacon mussarela ovo cebola tomate alface')],
  'xis-salada': [['2 queijos', 'presunto'], P('carne presunto mussarela ovo alface tomate pao')],
  'xis-da-casa': [['2 queijos', 'batata palha'], P('batata-palha milho carne ovo ervilha presunto mussarela')],
  'xis-duplo': [['2 hambúrgueres', '2 ovos'], P('carne ovo pao presunto carne mussarela ovo')],
  'xis-bacon': [['bacon', '2 queijos'], P('bacon ovo pao presunto carne mussarela bacon')],
  'xis-picanha': [['picanha', '2 queijos'], P('picanha ovo pao presunto mussarela alface tomate')],
  'xis-file': [['filé', '2 queijos'], P('file ovo pao presunto mussarela alface tomate')],
  'xis-galinha': [['galinha', '2 queijos'], P('frango ovo pao presunto mussarela alface tomate')],
  'xis-coracao': [['coração', '2 queijos'], P('coracao ovo pao presunto mussarela alface tomate')],
  'torrada-americana': [['pão de xis', '2 presuntos'], P('presunto ovo pao mussarela presunto alface tomate')],
};
const ENTRADAS = {
  'almofadinha-queijo-gouda': [['6 unidades', 'molho Aioli'], P('queijo-empanado limao queijo-empanado ovo queijo-empanado limao queijo-empanado')],
  'fritas-mini': [[], P('batata batata batata batata batata batata batata')],
  'polenta-frita-mini': [[], P('polenta polenta polenta polenta polenta polenta polenta')],
  fritas: [[], P('batata batata batata batata batata batata batata')],
  'polenta-frita': [[], P('polenta polenta polenta polenta polenta polenta polenta')],
};
const PRATOS = {
  'bauruzinho-de-frango': [['filé de frango', 'molho de tomate'], P('frango mussarela presunto tomate batata arroz pao')],
  'bauruzinho-de-file': [['filé mignon', 'molho de tomate'], P('file mussarela presunto tomate batata arroz pao')],
  'bauru-de-file': [['serve 03 pessoas', '1/2 serve 02 pessoas'], P('file presunto mussarela tomate batata arroz pao')],
  'bauru-de-file-4-queijos': [['serve 03 pessoas', '1/2 serve 02 pessoas'], P('file mussarela presunto mussarela batata tomate arroz')],
  'file-com-aspargos-palmito-e-cebola': [['serve 02 pessoas', 'na manteiga'], P('aspargos palmito file cebola batata arroz pao')],
  'file-com-molho-gorgorgonzola-e-bacon': [['serve 02 pessoas', 'molho gorgonzola'], P('bacon gorgonzola file mussarela batata arroz pao')],
};
const SOBREMESAS = {
  'brownie-chocolate-branco-com-nozes': [['com nozes'], P('nozes brownie-peca brownie-peca nozes brownie-peca nozes brownie-peca')],
  'brownie-ninho-com-nutella': [['ninho com nutella'], P('chocolate brownie-peca brownie-peca chocolate brownie-peca chocolate brownie-peca')],
  'churros-com-doce-de-leite': [['5 unidades', 'doce de leite'], P('churros doce-de-leite churros doce-de-leite churros doce-de-leite churros')],
  'mini-brownie-ninho-com-nutella': [['ninho com nutella'], P('brownie-peca chocolate brownie-peca chocolate brownie-peca chocolate brownie-peca')],
};

// a frase sob a cena é a descrição da casa; nos baurus, sem a parte do "Serve" (que vai nos adesivos)
const painel = (id, titulo, cor, tabela) => ({
  id,
  titulo,
  cor,
  itens: Object.entries(tabela).map(([idItem, [selos, pecas]]) => {
    const item = ITENS.get(idItem);
    const frase = umaLinha(item.desc.split('*')[0]);
    return { id: idItem, nome: item.nome, linha: item.preco, ingredientes: frase ? [frase] : [], selos, pecas };
  }),
});

export const CARDAPIO = [
  painel('burguer', 'Burguer', 'cheddar', BURGUER),
  painel('xis', 'Xis', 'tomate', XIS),
  painel('entradas', 'Entradas', 'mate', ENTRADAS),
  painel('pratos', 'Pratos', 'carvao', PRATOS),
  painel('sobremesas', 'Sobremesas', 'ferrugem', SOBREMESAS),
];

// Palavras da faixa que corre com a rolagem (duas linhas).
export const FAIXA = [
  ['Burguer', 'Xis', 'Bauru', 'Filé', 'Entradas', 'Sobremesa', 'Ana Rech'],
  ['Cheddar', 'Bacon', 'Gorgonzola', 'Brie', 'Picanha', 'Fritas', 'Caxias do Sul'],
];

// Cartões do mural: arquivos em public/img/mural/<n>.webp.
export const MURAL = ['01', '02', '03', '04', '05', '06'];
export const cartao = (n) => `./img/mural/${n}.webp`;

// Prato sem recorte em public/img/produtos/ aparece com a foto do cardápio, emoldurada (cardapio.css). A lista do que
// há de recorte vem do vite.config.js; gravou um recorte novo, basta montar de novo.
const temRecorte = (arquivo) => (typeof __RECORTES__ !== 'undefined' ? __RECORTES__ : globalThis.__RECORTES__ ?? []).includes(arquivo);
export const produto = (id) => (temRecorte(`${id}.webp`) ? `./img/produtos/${id}.webp` : `./img/menu/${id}.webp`);
export const miniatura = (id) => (temRecorte(`${id}-p.webp`) ? `./img/produtos/${id}-p.webp` : `./img/menu/${id}.webp`);
export const peca = (nome) => `./img/pecas/${nome}.webp`;
