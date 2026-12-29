# Handoff: site da Reges Burguer

Leia este arquivo antes de qualquer coisa. O usuário não quer repetir nada do que já foi dito.
Última atualização: 28/12/2026, depois de copiar para o painel as funções do lojista do Partiu Pedido.

## 1. Objetivo

Criar um site novo e personalizado para a **Reges Burguer** (hamburgueria de Ana Rech, Caxias do Sul/RS), no lugar do cardápio que usam hoje no Partiu Pedido (https://www.partiupedido.com.br/menu-reges-burguer), com a estética e a mensagem da casa. Depois: a **versão do lojista** (pedidos, status, entrega, pagamentos, frete etc.).

### Pedidos originais do usuário
- Fotos das comidas, nomes e descrições **100% exatos** do cardápio atual.
- Logo, cores e fontes a partir do Instagram @regesburguer.
- Parede grafitada do vídeo https://www.instagram.com/p/DZ2N__8t2Mt/ transformada em foto e usada no site.
- Bot de WhatsApp próprio, inspirado no do Partiu Pedido.
- Usar a estrutura da pasta `arquivos/` (demo "Capiá": painéis de papel rasgado, seletor, faixa, casa, mural, rodapé).
- Criar o guia `reges.md`.
- "Separe um agente para cada função, e outro agente que confere o pedido contra o resultado antes de me enviar" (pedido feito para a construção inicial).

### Referências enviadas
- Prints das funções do Partiu Pedido (lista na seção 7).
- WhatsApp do bot do Partiu Pedido: número 5551999651059.
- Design, cores e tipografia (**ainda não abertas; não mexer no visual por conta própria: quando o usuário chamar, perguntar quais alterações quer**):
  - https://www.instagram.com/p/DcmnP7LDVZi/?img_index=8
  - https://www.instagram.com/p/DZ89B2ht3FE/
  - https://www.instagram.com/p/DeKpVwviMsm/?img_index=1

**28/12: todos os arquivos do site ficam em `capia/reges/`** (rode os comandos de dentro dela). Os originais da demo Capiá (`arquivos/`, `CLAUDE.md`, `AGENTS.md`, `PROMPT.md`, `COMECE-AQUI.md`) ficam fora.

## 2. Preferências do usuário
- Português. Respostas curtas e diretas (modo "caveman"/conciso ativo).
- Não usar subagentes nem pesquisa sem necessidade (CLAUDE.md global), salvo o que ele pedir.
- Créditos ao autor nas artes.

## 3. Estado atual
- Site pronto e buildando sem aviso `[cardápio]`. Vite sem framework. `npm run dev` (porta 5173, config `reges` em `.claude/launch.json`).
- 5 painéis: Burguer (14), Xis (10), Entradas (7), Pratos (6), Sobremesas (4).
- Cardápio completo: 15 categorias, 79 itens (fonte única: `src/dados/menu.json`).
- **28/12: O site é só vitrine: todo "Pedir" leva ao Partiu Pedido (`MARCA.pedido`, https://www.partiupedido.com.br/menu-reges-burguer). Não há sacola nem pedido pelo site.** O WhatsApp ficou só como contato (`MARCA.whatsapp`). Versão anterior com sacola guardada em `sacola-retirada/`. O painel segue existindo (PDV, mesas etc.), mas não recebe pedidos do site; o bot ainda não foi ajustado.
- Bot em `bot/` (whatsapp-web.js, não oficial). 10/10 testes passam. Nunca conectado.
- **Painel do lojista** em `painel/` (`npm run loja`, porta 3000, `/painel/`), com as funções do lojista da aba "O sistema" do Partiu Pedido: painel inicial, todos os pedidos, PDV, mesas, reservas, itens, opcionais, desconto, cupons, QR Code, relatórios, configurações, usuários (dono, atendente, garçom), avaliações, Pix copia e cola, agendamento, motoboys, impressão, Pixel/Analytics e avisos automáticos pelo bot (`BOT_TOKEN`, `LOJA_URL`). Detalhes em `painel/README.md`. `npm test`: 10/10. Testado no navegador com dados descartáveis; `painel/dados/` real ainda não existe (senha criada no primeiro acesso, com código do terminal).
- Nada publicado. Não é repositório git.

## 4. Arquivos
| Onde | O que |
|---|---|
| `painel/server.js`, `painel/lib/` (`loja.js`, `base.js`, `pix.js`) | API, autenticação, papéis, regras, SQLite (`node:sqlite`) |
| `painel/public/` | `painel.js` (moldura), `ui.js`, `telas/` (`pedidos`, `venda`, `cardapio`, `loja`), `avaliar.html` |
| `src/loja.js` | no site: itens novos, opcionais, reserva, consentimento do Pixel/Analytics |
| `painel/test/*.test.js`, `painel/README.md` | testes e instruções |
| `src/dados/menu.json` | cardápio extraído do Partiu Pedido (nome, desc, preço, foto) |
| `src/config.js` | marca (`MARCA`), painéis, itens |
| `src/sections/*.html` | topo, hero, apelidos (macacos), faixa, casa, mural, pedido, reserva, rodape |
| `src/pedido.js` | abas do cardápio completo (e preços/faltas do painel, se houver servidor) |
| `src/styles/`, `src/motion/`, `src/marca/` | CSS, animações, geradores de HTML |
| `vite.config.js` | monta seções e confere imagens |
| `public/img/` | `menu/`, `produtos/`, `pecas/`, `fotos/`, `mural/`, `reges/` (logo, marca, macacos, mural) |
| `bot/src/` | `motor.js`, `pedido.js` (lê a mensagem da sacola), `loja.js` (dados), `horarios.js`, `whatsapp.js`; `bot/README.md` |
| `recortes-retirados/` | 12 recortes ruins guardados (o site usa a foto emoldurada) |
| `reges.md` | guia do projeto |
| `CLAUDE.md`, `AGENTS.md`, `PROMPT.md`, `arquivos/` | ainda descrevem a demo Capiá (referência, não é o site) |

## 5. O que foi feito (sucessos)
- Cardápio extraído do HTML do Partiu Pedido via `curl` + Python (todos os itens já vêm no HTML).
- Vídeo do mural baixado com `yt-dlp`, quadros com `ffmpeg`.
- Recortes de fundo com `rembg` (modelo `birefnet-general-lite` deu o melhor resultado na arte dos macacos).
- Demo convertida: capivara removida; fontes Anton, Montserrat, Sacramento.
- 28/12: três artes enviadas pelo usuário aplicadas: logotipo no hero (`marca.webp`), três macacos sem fundo (`macacos.webp`, no lugar dos emojis), mural completo (`mural.webp`) com crédito "Arte do mural: Róger Zortéa (@rzorteaart)".
- No boné do mural, o texto ilegível "NID & REGERY" foi trocado por "BURGUER".
- Endereço trocado para **Av. Rio Branco, 1657, sala 3** (confirmado pelo usuário) em site, bot e guia.
- Versão de celular conferida no painel do navegador (375 px).

- 28/12: painel criado; `src/pedido.js`, `sacola.html` (telefone, bairro, troco), `pedido.css`, `vite.config.js` (proxy `/api`) e `package.json` (`loja`, `test`) alterados. Feito sem subagentes.
- 28/12: funções do Partiu Pedido copiadas (sem subagentes). Defeitos achados no navegador e corrigidos: menu lateral escrevia "[object HTMLButtonElement]", "null" solto na tela e a CSP bloqueava a imagem do QR Code.

- 28/12: faltavam 6 pratos (categorias PRATOS EXECUTIVOS e CARNES NA PEDRA), agora incluídos com foto. Só as 2 tábuas seguem sem foto (o Partiu Pedido não tem).

- 28/12: botão "Peça agora" reduzido; o desenho da lambreta virou foto (`public/img/reges/moto.webp`, gerada no Figma, fundo removido pelo usuário; originais em `originais-moto/`).

- 28/12: botão "Peça agora" (opção C, escolhida pelo usuário): caixa escura, borda laranja, "PEÇA" em Poppins 800 e "agora" em Kaushan Script (pacotes @fontsource locais). Regras em `src/styles/hero.css`.

- 28/12: logo do site trocada pela versão preta e creme (digitalizada da foto da placa) em `logo.webp` e `favicon.png`; selo de cera laranja em `selo.webp`, ao lado de "Cardápio completo". Originais e logo colorida antiga em `originais-logo/`.

- 28/12: LIMPEZA a pedido do usuário: excluídos `bot/`, `originais-logo/`, `originais-moto/`, `recortes-retirados/`, `sacola-retirada/`, prévias e 16 imagens sem uso. Menções anteriores a essas pastas neste arquivo são histórico: não existem mais.

- 29/12: PAINEL REMOVIDO a pedido do usuário (`painel/` apagada, sem cópia). O site roda com `npm run dev` (porta 5173); não há `npm run loja` nem `npm test`. O código do site que só funcionava com o servidor (`src/loja.js`, reserva) ficou, inativo. Menções anteriores ao painel neste arquivo são histórico.

- 29/12: peças flutuantes de cada prato seguem os ingredientes da descrição (tabelas em `src/config.js`); 27 peças novas em `public/img/pecas/`, geradas no Figma. "Queijo" sem tipo aparece como mussarela (confirmar com a casa).

## 6. O que falhou ou ficou incompleto, e por quê
| Falha | Por quê | O que se fez |
|---|---|---|
| Mural a partir do vídeo mostrava só Mona Lisa e 1 macaco | vídeo com texto "EM BREVE" e foto de capa parcial | resolvido com a arte enviada pelo usuário |
| 12 recortes de pratos com "mordida" ou corte reto | caneca de molho cobria o pão; foto original já cortada | usa a foto emoldurada |
| Tábuas (2 itens) sem foto | o cardápio antigo não tem | faltam fotos da casa |
| Baixar quadros pelo navegador | abre janela "salvar como" que o agente não vê | usar `yt-dlp` |
| Parser Python com acentos | console em cp1252 | rodar com `python -X utf8` |
| Logo errado na 1ª versão (wordmark antigo) | arquivo do Partiu Pedido é o logo antigo | trocado pelo selo do Instagram |
| Logo novo saiu com o "R" cortado | recorte apertado | refeito |
| Adesivos cobriam título e macacos | posições da demo | reposicionados em `apelidos.css` |
| Bot atual do Partiu Pedido não foi testado | usuário escolheu "deixar assim" | bot feito pelas funções dos prints |
| Animações em movimento não conferidas | painel do navegador não gera quadros | usuário precisa olhar no navegador real |
| Não testado em celular físico, `dist/` em servidor estático, leitor de tela, `prefers-reduced-motion` | fora do alcance | pendente |

## 7. Funções do Partiu Pedido (dos prints)
Atendimento automático no WhatsApp, Pix automatizado, nota fiscal automática, PDV de balcão, mesas e garçom, cardápio digital, painel de gestão, status em tempo real, impressão automática, QR Code, cupons, relatórios, reservas de mesa, agendamento de pedidos, opcionais e sabores, usuários adicionais, avaliações, top clientes, ligação automática para pedidos pendentes, Pixel do Facebook, Google Analytics.

## 7b. Painel: o que ainda não faz
Pix com confirmação automática, nota fiscal, cartão online e ligação automática (pedem fornecedor pago; o alerta sonoro repetido substitui a ligação). Ficaram de fora por serem serviços da própria Partiu Pedido: Indique e Ganhe, Sugestões e Suporte. Não testados: impressão física, som, aviso automático com o bot conectado, Pix em banco real, Pixel/Analytics com códigos reais. Publicar exige hospedagem com Node, disco e HTTPS.
Próximos passos prováveis: o dono cadastrar bairros, pagamentos, mesas, motoboys e Pix; conectar o bot; escolher hospedagem.

## 8. Pendências para confirmar com a hamburgueria
- Formas de pagamento e taxa de entrega (`[preencher]`; não inventar valores).
- WhatsApp 54 99376-3151 (do cadastro no Partiu Pedido).
- Horário: usado o do Instagram (terça a sábado 18h–23h; sexta e sábado 11h–13h30). O Partiu Pedido diz 17h45 e almoço na quinta. Em 28/12 o usuário testou o do Partiu e mandou voltar.
- Instagram e Partiu Pedido ainda mostram endereço 3333.
- Textos criados por nós ("Casa nova em Ana Rech.", frases dos macacos).
- Autorização do mural e das fotos; autor do logo e da arte dos macacos (para creditar).
- Hospedagem, `SITE_URL` e `DONOS` do bot.
