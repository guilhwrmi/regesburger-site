# Guia do projeto — Reges Burguer

Site de uma página do **Reges Burguer** (Av. Rio Branco, 1657, sala 3 - Ana Rech, Caxias do Sul/RS), feito a partir da demo Capiá. Vite sem framework, Lenis, fontes Anton, Montserrat e Sacramento. **O cardápio tem duas vistas: uma pilha de painéis de tela cheia, que sobem um sobre o outro com a borda de papel rasgado (em cada um, um seletor troca o prato, os ingredientes soltos e as características), e o "Cardápio completo" em abas. O site é só vitrine: todo "Pedir" leva ao Partiu Pedido (`MARCA.pedido`).** A régua é site de marca grande de comida: se algo parece "ok", ainda não está pronto.

O código que vale é o de `src/`, `index.html`, `public/`. `../arquivos/` é o material original da demo (não copie por cima). `CLAUDE.md`, `AGENTS.md`, `COMECE-AQUI.md` e `PROMPT.md` ainda descrevem a Capiá; onde divergirem deste guia, vale este.

## Regra de ouro dos dados
- Nomes, descrições e preços vêm **só** de `src/dados/menu.json` (cópia do cardápio da casa). Grafia 100% como a casa escreve, inclusive erros e letras cirílicas (ver pendências). Não "corrija" sem autorização da casa.
- Nada inventado como se fosse do Reges. O que não foi informado fica `[preencher]`.

Artes enviadas pela casa em 2026-12-28: `reges/marca.webp` (logotipo no hero), `macacos.webp` e `mural.webp`. Endereço certo, confirmado pelo usuário: Av. Rio Branco, 1657, sala 3 (o Instagram e o cardápio antigo ainda mostram 3333).

## Sem servidor
O painel do lojista foi removido em 29/12. O site é estático: todo "Pedir" leva ao Partiu Pedido (`MARCA.pedido`). Rodar com `npm run dev`; publicar a `dist/`.

## Arquitetura
- **Uma seção por arquivo.** O `index.html` só tem o `<head>` e a ordem das seções; o plugin `secoes` do `vite.config.js` monta a página no dev e no build.
- **Ordem da página:** topo (e gaveta), `hero`, `apelidos`, `faixa`, painéis, `pedido`, `mural` (a parede), `casa`, `rodape`, `reserva`.

| marca no HTML | vira |
|---|---|
| `<!-- @secao nome -->` | `src/sections/nome.html` |
| `<!-- @paineis -->` | os painéis do cardápio (`src/marca/paineis.js` + `src/config.js`) |
| `<!-- @faixa -->` | as duas linhas de palavras (`FAIXA`) |
| `<!-- @menu-cardapio classe -->` | links dos painéis (suspenso e gaveta) |
| `<!-- @abas -->` / `<!-- @lista-cardapio -->` | abas e lista do cardápio completo (15 categorias, escritas no build) |
| `<!-- @mural-pilha -->` | pilha de cartões do celular (`MURAL`) |
| `%marca:campo%` | um dado de `MARCA` |
| `<!-- @borda -->` | a variável `--borda` (`src/marca/borda.js`) e `--primeiro-painel` |

- **`src/config.js`**: `MARCA`, `ORDEM` das categorias, `CATEGORIAS`/`ITENS` (lidos do `menu.json`), as tabelas dos painéis (`BURGUER`, `XIS`, `ENTRADAS`, `PRATOS`, `SOBREMESAS`: adesivos e sete peças por item), `CARDAPIO`, `FAIXA`, `MURAL` e os caminhos `produto()`, `miniatura()`, `peca()`, `cartao()`. O build e o navegador leem o mesmo arquivo.
- **Recorte ou foto:** `produto()` usa `public/img/produtos/<id>.webp`; sem recorte, usa a foto do cardápio em `public/img/menu/<id>.webp`, emoldurada (CSS por `src*='/menu/'`). A lista de recortes entra pelo `__RECORTES__` do Vite: recorte novo pede novo build (no dev, reinicie o servidor).
- **Aviso no terminal:** a cada montagem o `vite.config.js` confere pratos, peças (sete por item), fotos, `reges/logo|mural|marca|macacos` e cartões. O aviso começa com `[cardápio]`.
- **CSS é uma folha só**, `src/styles/site.css`, por `@import`: fontes, Lenis, `tokens`, `base`, `topo`, `hero`, `apelidos`, `faixa`, `cardapio`, `casa`, `rodape`, `pedido`, `mural-casa`. Ligada por `<link>`; no `<head>`, inline, a cor da primeira tela, a borda e o pré-carregamento das três fontes. Nunca importe CSS pelo JS.
- **Módulos:** `src/main.js` liga, nesta ordem: rolagem, topo, apelidos, faixa, seletores, painéis, casa, mural e pedido.

| arquivo | o que faz |
|---|---|
| `src/motion/rolagem.js` | Lenis e o ponto único de rolagem (`naRolagem()`, `pede()`, `rolaPara()`, `trava()`, `solta()`, `reduzido`) |
| `src/motion/topo.js` | suspenso "Cardápio" e gaveta do menu |
| `src/motion/apelidos.js` | adesivos que se afastam do título (`FORCAS`) e burger de lambreta (`VOO`) |
| `src/motion/faixa.js` | duas linhas de palavras que andam com a rolagem (`BASES`, `ANDA`) |
| `src/motion/seletor.js` | fila de itens, laço, setas, teclado, arrasto e troca da cena (`TROCA`) |
| `src/motion/cardapio.js` | bolinha e cor da vez (`LINHA`), chegada do prato (`CHEGADA`), peças soltas (`JEITOS`), `inert` do painel coberto |
| `src/motion/casa.js` | selos e fotos com rebote |
| `src/motion/mural.js` | rastro de cartões no mouse, toque e pilha do celular |
| `src/pedido.js` | abas do cardápio completo, sacola e envio pelo WhatsApp |
| `src/marca/paineis.js` | HTML dos painéis, faixa, menus, abas, lista e pilha |
| `src/marca/borda.js` | máscara do papel rasgado (semente fixa) |

## Seções
- **Topo:** logo, "Cardápio" (suspenso com os cinco painéis e "Cardápio completo"), A casa, O mural, Pedir, Contato. Gaveta abaixo de 900 px.
- **Hero** (`#inicio`): "Reges / Burguer", "Casa nova em Ana Rech.", "Ver o cardápio", selo com logo, seis ingredientes, `produtos/hero.webp` e etiqueta "Peça agora" (leva a `#pedido`).
- **Três macacos** (`apelidos.html`, id `macacos`): `reges/macacos.webp` (recorte da arte dos três macacos), "Não vejo, não ouço, só como.", três adesivos, lambreta e "Ver o mural".
- **Faixa:** `Burguer, Xis, Bauru, Filé, Entradas, Sobremesa, Ana Rech` / `Cheddar, Bacon, Gorgonzola, Brie, Picanha, Fritas, Caxias do Sul`.
- **Painéis** (`#cardapio`): Burguer (cheddar, 14 itens), Xis (tomate, 10), Entradas (mate, 5), Pratos (carvão, 6), Sobremesas (ferrugem, 4).
- **Cardápio completo** (`#pedido`): abas; aparece sem JavaScript.
- **Parede** (`#mural`): "A parede é obra de arte", mural de Róger Zortéa (`reges/mural.webp`, a arte completa), crédito e link `@rzorteaart`.
- **Casa** (`#casa`): selos (12 anos, casa nova, espaço maior, mural exclusivo, Ana Rech), "Casa nova, mesmo Reges", cinco fotos (`parque`, `pinhao`, `pao`, `chapa`, `casa`, em 640 e 1200) e carimbo com logo.
- **Rodapé** (`#contato`): "Segue o Reges no @regesburguer" com rastro/pilha de cartões; "Bateu a fome? Chama o Reges." com botão do WhatsApp; endereço (link do Maps), horários, © 2026, redes e o nome gigante "REGES BURGUER". Não há mais formulário de recado.

## Dados da casa
| campo | valor |
|---|---|
| Endereço | Av. Rio Branco, 1657, sala 3 - Ana Rech, Caxias do Sul/RS |
| Horário | terça a sábado 18h às 23h |
| Almoço | sexta e sábado 11h às 13h30 |
| Fechado | domingo e segunda |
| WhatsApp | 54 99376-3151 (`https://wa.me/5554993763151`) |
| Instagram | @regesburguer |

## Design system
- **Cores** (`tokens.css`): `--carvao` `#120e0c`, `--carvao-2` `#2a1a12`, `--pao` `#f4e7d0`, `--branco` `#fffaef`, `--cheddar` `#f08c1f`, `--tomate` `#bd261b`, `--mate` `#23482f`, `--ferrugem` `#a3421a`; `--tomate-claro` `#ff6a50` e `--mate-claro` `#8fc79a` para letra sobre o carvão.
- **Tipos:** `--fonte-titulo` Anton (títulos, peso 400, caixa alta); `--fonte` Montserrat variável (texto e botões); `--fonte-mao` Sacramento (letra de mão).
- **Logo:** `public/img/reges/logo.webp`; `public/favicon.png`; `theme-color` `#120e0c`.
- **Foco:** contorno fora do elemento, cor por superfície (`--foco`): amarelo sobre escuro, carvão sobre claro e amarelo, branco sobre vermelho, verde e ferrugem. Seção nova com fundo próprio define o seu.
- **Formas:** botão é uma plaquinha pintada à mão (`--pao-a/b/c`, raios em `em`, classe `botao`, nunca `border-radius` em %); adesivo com pontinha de balão; papel rasgado (`.rasgo--topo`, `.rasgo--pe`, `.painel__borda` com `--cor-de-tras`); fotos em "pedra de rio" (três `clipPath` em `casa.html`).
- **Escala:** cenas acompanham a tela (hero e macacos em `cqw`; painéis em `--u`, palco 1440 × 750, no celular 390 × 780). Seções comuns usam `--su` (1280; celular 390).

## Cardápio completo
Gerado do `menu.json` em 27/12/2026. Ordem do site (`ORDEM` em `config.js`). "Lançamentos" repete itens de "Burguer" (mesmo `id`). Se o `menu.json` mudar, vale o arquivo, não esta cópia.

### LANÇAMENTOS
- **BURGUER MAMMA MIA** — R$ 59,00 — Pão brioche, maionese caseira, 170g de hambúrguer, tomate cereja confitado na manteiga, mussarela e pesto de manjericão.
- **BURGUER BRIE** — R$ 62,00 — Maionese da casa, alface americana, 170g de hambúrguer, queijo brie, geléia de frutas vermelhas.
- **BURGUER PROVOCAXI** — R$ 62,00 — Maionese de gorgonzola, 170g de hambúrguer, geléia de abacaxi, provolone defumado, farofa de bacon.
- **BURGUER GALINHA EMPANADINHA** — R$ 59,00 — Pão brioche, molho especial da casa, alface americana, tomate, peito de frango empanado, cheddar e farofa de bacon.

### BURGUER
- **BURGUER MAMMA MIA** — R$ 59,00 — Pão brioche, maionese caseira, 170g de hambúrguer, tomate cereja confitado na manteiga, mussarela e pesto de manjericão.
- **ABACALONE** — R$ 62,00 — Pão brioche, maionese caseira, 170g de hambúrguer, provolone tostado, abacaxi em calda e bacon.
- **BACONZOLLA** — R$ 62,00 — Pão brioche, maionese caseira, / 170g de hambúrguer, gorgonzola, bacon caramelizado e rúcula.
- **BURGUER BRIE** — R$ 62,00 — Maionese da casa, alface americana, 170g de hambúrguer, queijo brie, geléia de frutas vermelhas.
- **BURGUER PROVOCAXI** — R$ 62,00 — Maionese de gorgonzola, 170g de hambúrguer, geléia de abacaxi, provolone defumado, farofa de bacon.
- **ONION BBQ** — R$ 62,00 — Pão brioche, maionese caseira, / 170g de hambúrguer, bacon, anéis / de cebola e molho barbecue,cheddar
- **SASA** — R$ 59,00 — Pão brioche, molho especial, 170g de hambúrguer, cebola roxa, / picles, cheddar, alface americana.
- **VEGGIE** — R$ 59,00 — Pão brioche, molho aioli, burguer de aipim com cogumelo, / mussarela, alface americana e picles.
- **BURGUER DA CASA** — R$ 59,00 — Pão brioche, maionese caseira, cebola / caramelizada, 180g de hambúrguer, cheddar, bacon, queijo, rúcula e alface.
- **BURGUER DUPLO** — R$ 62,00 — Pão brioche, maionese caseira, / 2 hambúrgueres de 180g e cheddar.
- **BURGUER PÃO CARNE E QUEIJO** — R$ 46,00 — Pão brioche, maionese caseira, / 180g de hambúrguer e cheddar.
- **BURGUER PORCATIO DE LA PORQUERA** — R$ 59,00 — Pão brioche, maionese de carne, 180g hambúrguer de carne de porco, bacon,  cebola caramelizada e cheddar.
- **BURGUER GALINHA EMPANADINHA** — R$ 59,00 — Pão brioche, molho especial da casa, alface americana, tomate, peito de frango empanado, cheddar e farofa de bacon.
- **BURGUER QUEIJO EMPANADO** — R$ 62,00 — Pão brioche, maionese caseira, 180g de hambúrguer, queijo empanado, alface, tomate e cheddar.

### XIS
- **XIS GALINHÃO** — R$ 58,50 — Pão, galinha, 3 queijos, bacon, cebola, ovo, maionese, alface e tomate
- **XIS SALADA** — R$ 39,50 — Pão, maionese, ovo / hambúrguer, alface, presunto, /  e tomate. /  2 queijos,
- **XIS DA CASA** — R$ 42,50 — Pão, hambúrguer, presunto, 2 queijos, ovo, maionese, / alface, tomate, milho, ervilha e batata palha.
- **XIS DUPLO** — R$ 56,50 — Pão, 2 hambúrgueres, 2 presuntos, / 2 queijos, 2 ovos, maionese, alface e tomate.
- **XIS BACON** — R$ 56,50 — Pão, hambúrguer, bacon, presunto, / 2 queijos, ovo, maionese, alface e tomate.
- **XIS PICANHA** — R$ 62,50 — Pão, picanha, presunto, 2 queijos, ovo, / maionese, alface e tomate.
- **XIS FILÉ** — R$ 62,50 — Pão, filé, presunto, 2 queijos, ovo, / maionese, alface e tomate.
- **XIS GALINHA** — R$ 50,50 — Pão, galinha, presunto, 2 queijos, / ovo, maionese, alface e tomate.
- **XIS CORAÇÃO** — R$ 56,50 — Pão, coração, presunto, 2 queijos, / ovo, maionese, alface e tomate.
- **TORRADA  AMERICANA** — R$ 32,50 — Pão de xis, 2 queijos, 2 presuntos, ovo, / maionese, alface, tomate.

### ENTRADAS
- **ALMOFADINHA QUEIJO GOUDA** — R$ 25,00 — 6 unidades de almofadinha de queijo Gouda acompanhado de molho Aioli (alho,limao siciliano,azeite de oliva e ovo)
- **FRITAS MINI** — R$ 25,00
- **POLENTA FRITA MINI** — R$ 18,00
- **FRITAS** — R$ 35,00
- **POLENTA FRITA** — R$ 28,00
- **DADINHO DE ТАРIOCA** — R$ 25,00
- **ANÉIS DE CEBOLA** — R$ 25,00

### BAURU INDIVIDUAL
- **BAURUZINHO DE FRANGO** — R$ 100,00 — Filé de frango, queijo, presunto e molho de tomate. Acompanha: Arroz, fritas, pão e salada.
- **BAURUZINHO DE FILÉ** — R$ 155,00 — Filé mignon, queijo, presunto e molho de tomate. / Acompanha: Arroz, fritas, pão e salada.

### BAURUS
- **BAURU DE FILÉ** — A partir de R$ 295,00 — Filé mignon, presunto, queijo, molho de tomate / Acompanha: Arroz, fritas, pães e salada. / *Serve 03 pessoas -  / Opção 1/2 Bauru / *Serve 02 pessoas
- **BAURU DE FILÉ 4 QUEIJOS** — A partir de R$ 325,00 — Filé mignon, presunto, queijo, molho de tomate / Acompanha: Arroz, fritas, pães e salada. / *Serve 03 pessoas / Opção 1/2 Bauru / *Serve 02 pessoas

### TÁBUAS
- **PICADO NA TÁBUA DE FILÉ** — R$ 165,00 — Iscas de filé, fritas, queijo coalho na chapa e farofa. / Serve duas pessoas.
- **PICADO NA TÁBUA DE PICANHА** — R$ 175,00 — Iscas de picanha, fritas, queijo coalho na chapa e farofa. / Serve duas pessoas.

### FILÉS
- **FILÉ COM ASPARGOS PALMITO E CEBOLA** — R$ 225,00 — Filé mignon, aspargos, palmito e cebola na manteiga. / Acompanha: Arroz, fritas, pães e salada. / Serve 02 pessoas.
- **FILÉ COM MOLHO GORGORGONZOLA E BACON** — R$ 225,00 — Filé mignon, queijo, molho gorgonzola e bacon. / Acompanha: Arroz, fritas, pães e salada. / Serve 02 pessoas.

### SOBREMESA
- **BROWNIE CHOCOLATE BRANCO COM NOZES** — R$ 50,00
- **BROWNIE NINHO COM NUTELLA** — R$ 45,00 — Brownie com cobertura de ninho com nutella
- **CHURROS COM DOCE DE LEITE** — R$ 25,50 — 5 unidades de Churros com Doce de Leite
- **MINI BROWNIE NINHO COM NUTELLA** — R$ 15,00 — Mini brownie com cobertura de ninho com nutella

### BEBIDAS
- **Coca-Cola 2l** — R$ 20,00
- **Coca-Cola 600ml** — R$ 12,00
- **Coca-Cola Zero 2l** — R$ 20,00
- **Coca-Cola Zero 600ml** — R$ 12,00
- **Fanta Laranja 2l** — R$ 18,00
- **Fanta Laranja lata 350ml** — R$ 9,00
- **Fruki Guaraná 2l** — R$ 15,00
- **Fruki Guaraná 350ml** — R$ 9,00
- **Fruki Guaraná Zero 350ml** — R$ 9,00
- **Sprite 2l** — R$ 18,00
- **Sprite lata 350ml** — R$ 9,00
- **Água Mineral sem  gás** — R$ 6,00
- **Água Mineral com gás** — R$ 6,00
- **Coca-Cola lata 350ml** — R$ 9,00
- **Coca-Cola Zero lata 350ml** — R$ 9,00
- **H20** — R$ 10,00

### SUCOS
- **Suco de Laranja** — R$ 15,00
- **Suco de Abacaxi** — R$ 15,00
- **Suco de Abacaxi com Hortelã** — R$ 15,00
- **Suco de Morango** — R$ 15,00

### CERVEJAS
- **Cerveja Heineken 600ml** — R$ 22,00
- **Cerveja Original 600ml** — R$ 20,00
- **Cerveja Corona Long** — R$ 15,00
- **Cerveja Heineken Long** — R$ 15,00
- **Cerveja Heineken Long Zero** — R$ 15,00

### FEIRINHA DO REGES
- **Doce de Leite Conaprole 970g** — R$ 75,00

## Mural
- **Parede:** imagem única do mural do salão, com crédito obrigatório a Róger Zortéa.
- **Rastro e pilha:** `MURAL = ['01'…'06']`, arquivos `public/img/mural/<n>.webp` (9:16, 612 × 1088). Mouse solta cartões (constantes no topo de `mural.js`); tablet solta um por toque; no celular é uma pilha que troca a cada toque. Cartão novo: `node ../arquivos/fonte/imagens.mjs mural <numero> <arquivo>` e acrescente o número na lista.

## Regras de movimento
- Números em constantes nomeadas no começo de cada módulo.
- O que acompanha a rolagem não usa tempo; o que usa tempo não acompanha a rolagem. Adesivos, lambreta, faixa, chegada do prato, deriva das peças e casa são função da posição; troca de item, fila e cartões são por tempo.
- Tudo passa por `naRolagem()`: nada de `scroll` solto nem laço novo para ler a rolagem. A cada quadro, só `transform`, `translate`, `scale`, `rotate`, `opacity` (por variável CSS).
- Painéis: `position: sticky; top: 0` e `z-index` crescente, nunca `fixed`. `.cardapio__folga` é o tempo parado (56svh; celular 32svh). Painel coberto fica `inert`.
- Cores saem do `config.js`: `painel--<cor>`, `--cor-de-tras`, `--primeiro-painel`, `data-cor`.
- Cena com sete vagas; 2 e 7 desfocadas.
- Troca de item: imagens baixadas e decodificadas **antes** de a cena apagar (`carrega()`); não troque `src` direto.
- Laço: com mais de quatro itens (no celular, sempre) há cópias nas pontas, criadas em documento à parte (`forno`) e fora do teclado.
- `prefers-reduced-motion`: sem Lenis, paralaxe e flutuação; trocas em corte seco. Movimento novo respeita `reduzido`.

## Celular: regras que não se quebram
- Nunca rolar para o lado. Conserte a origem; `overflow-x: clip` em `html` e `body` é só rede de segurança (`hidden` quebra o `sticky`).
- No toque a rolagem é a do aparelho (`syncTouch: false`); nenhum `scrollTo` durante o dedo ou a inércia.
- Alturas em `svh`, nunca `100vh`/`dvh` nas seções.
- Imagens fora da primeira tela com `loading="lazy"`, `decoding="async"`, `width` e `height`; só o hero tem `fetchpriority="high"`.
- Gaveta no lugar do menu; bolinhas somem; fila com o escolhido no centro; casa em duas colunas; mural em pilha; abas do cardápio completo rolam dentro da própria barra; nome do pé em duas linhas.
- Hover só em `@media (hover: hover)`; alvos de 44 px; campo com fonte de 16 px.
- Conferir em 390 × 844 e 390 × 664: no hero, tomate e alface nunca atrás do botão.

## Como checar
- `npm install` e `npm run build`, sem erro e sem aviso `[cardápio]`.
- `npx vite preview`: hero completo, recarregar sem página crua, console limpo.
- Rolando devagar e depressa: macacos, lambreta, faixa, painéis com rasgo (sem faixa de outra cor entre eles), bolinha certa, casa com rebote **e título e parágrafo legíveis**.
- Mouse e teclado: setas, clique, ← → nas abas do seletor, bolinhas, suspenso, rastro do mural, Tab do começo ao fim com foco visível e nunca em painel coberto.
- Trocar **todos** os itens de cada painel (nome de peça errado só aparece ali).
- Cardápio completo: cada aba, as fotos (tábuas não têm foto).
- "Pedir", "Peça agora" e "Fazer pedido": abrem o Partiu Pedido em nova aba.
- Celular nos dois tamanhos, sem rolagem lateral.
- `dist/` numa subpasta com servidor estático de verdade: `python -m http.server 8765` na raiz, abrir `http://localhost:8765/dist/`, sem 404; derrube no fim. `vite preview` esconde arquivo faltando.
- Sem navegador para ver a tela, não dê por conferido: peça para a pessoa olhar.

## Personalizar
Antes de mudar, pergunte: que material existe (cardápio, fotos, logo, links) e o que manter.

| o quê | onde |
|---|---|
| Nome, endereço, horários, telefone, @, link do pedido | `MARCA` em `config.js`; textos fixos em `topo.html`, `hero.html`, `casa.html`, `rodape.html`, `mural.html`, `<title>`/`description` do `index.html` |
| Preço, nome, descrição, item novo | `src/dados/menu.json`; foto em `public/img/menu/<id>.webp` |
| Ordem das categorias do cardápio completo | `ORDEM` em `config.js` (categoria nova no JSON precisa entrar aqui) |
| Item num painel | tabela do painel em `config.js`: `id` do JSON, adesivos (até dois) e sete peças |
| Painéis (de um a seis) | `CARDAPIO` em `config.js`: id, título, cor, tabela |
| Cor nova de painel | `tokens.css` + classe `painel--<nome>` em `cardapio.css` com `--foco` |
| Recorte de prato | `node ../arquivos/fonte/imagens.mjs produto <id> <png transparente>` |
| Peça solta, hero, foto da casa | `imagens.mjs peca|hero|foto` (hero: acerte `width`/`height`) |
| Faixa, cartões | `FAIXA`, `MURAL` |
| Adesivos dos macacos | `apelidos.html`; posição `--t`/`--l` em `apelidos.css` |
| Fontes | `@import` em `site.css`, `preload` no `index.html`, `tokens.css` |

Regras ao trocar:
- Toda imagem nova passa pelo `imagens.mjs`; nunca PNG grande direto em `public/img/`.
- Pratos em fundo transparente, mesmo ângulo e mesma luz. Fotos da casa 3:2; cartões 9:16.
- O nome gigante do pé usa `textLength` em SVG (`rodape.html`): com outra frase, confira se não distorce.
- O selo redondo usa `textLength="452"`: frase perto de 40 caracteres, terminando em " ·".
- Depois de qualquer troca: build, computador, celular, todos os itens e.

## Pendências / [preencher]
1. **Defeito visto no código:** `.casa` (`casa.css`) tem `color: var(--pao)` sobre `background: var(--pao)`; o título e o parágrafo da casa ficam invisíveis. Não corrigido (este guia não altera código).
2. Endereço público do site: `[preencher]`.
3. Sem foto: Picado na tábua de filé e de picanha; o painel não tem Tábuas.
4. Sem recorte (só foto do cardápio): bebidas, sucos, cervejas e doce de leite. Não aparecem nos painéis.
8. Conferir com a casa a grafia: "GORGORGONZOLA", "DADINHO DE ТАРIOCA" e "PICANHА" (letras cirílicas), "TORRADA  AMERICANA" (espaço duplo).
9. Confirmar com a casa: textos da casa e selos, frases dos macacos, adesivos dos painéis, peças escolhidas para cada item, origem e autorização das fotos e dos seis cartões do mural, autorização do artista para usar o mural.
10. Sobras da demo: `public/img/reges/mural-mobile.webp` sem uso no código, estilo `.apelido--4` sem elemento, `arquivos/` e os guias da Capiá.
11. Pix com confirmação automática e Cloud API oficial: fora do escopo atual.
12. Publicação: hospedagem e domínio `[preencher]`.
